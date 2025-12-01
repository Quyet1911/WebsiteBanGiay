using Microsoft.EntityFrameworkCore;
using WebsiteBanGiay.Entities;
using WebsiteBanGiay.Models;
using WebsiteBanGiay.Enums;
using WebsiteBanGiay.Helpers;

namespace WebsiteBanGiay.Services
{
    public class CheckoutService : ICheckoutService
    {
        private readonly QuanLyBanGiayContext _db;
        private const int LOCK_HOURS = 24; // Trong 24h giữ giá cũ

        public CheckoutService(QuanLyBanGiayContext db)
        {
            _db = db;
        }

        public static string TaoMaDonHang()
        {
            var rand = Random.Shared.Next(10000, 99999);
            return $"DH{DateTime.Now:yyyyMMdd}-{rand}";
        }

        public async Task<CheckoutResultModel> CheckoutAsync(CheckoutRequestModel req, CancellationToken ct = default)
        {
            if (req.CartItemIds is null || req.CartItemIds.Count == 0)
                return new CheckoutResultModel { Success = false, Message = "Danh sách sản phẩm trống." };

            // Lấy các dòng giỏ tương ứng theo Stt (ID của item trong giỏ)
            var cartItems = await _db.Carts
                .Where(c => c.CustomerId == req.CustomerId && req.CartItemIds.Contains(c.Stt))
                .ToListAsync(ct);

            if (cartItems.Count == 0)
                return new CheckoutResultModel { Success = false, Message = "Không tìm thấy sản phẩm để mua." };

            // (tuỳ chọn) reprice
            var repriced = await RepriceCartIfNeededAsync(cartItems, ct);

            // Gom nhóm theo (ProductId, Size) vì có thể 1 sp/size xuất hiện nhiều dòng
            var cartGroups = cartItems
                .GroupBy(ci => new { ci.ProductId, Size = ci.Size })   // ci.Size là text size trong Cart
                .Select(g => new { g.Key.ProductId, g.Key.Size, TotalQty = g.Sum(x => x.SoLuong) })
                .ToList();

            using var trx = await _db.Database.BeginTransactionAsync(ct);
            try
            {
                // ===== TÍNH TIỀN =====
                decimal subtotal = cartItems.Aggregate(0m, (acc, x) => acc + ((decimal)x.Price * x.SoLuong));

                // ===== VOUCHER (giữ nguyên logic cũ) =====
                decimal discount = 0m;
                OrderVoucher? orderVoucher = null;

                if (!string.IsNullOrWhiteSpace(req.DiscountCode))
                {
                    var now = DateTime.UtcNow;
                    var voucher = await _db.VoucherLists.FirstOrDefaultAsync(v =>
                        v.VoucherId == req.DiscountCode &&
                        v.IsActive &&
                        v.StartDate <= now && v.EndDate >= now &&
                        v.SoLuong > 0, ct);

                    if (voucher != null)
                    {
                        if (voucher.TypeVoucher.Equals("percent", StringComparison.OrdinalIgnoreCase))
                            discount = Math.Round(subtotal * (voucher.ValueVoucher / 100m), 0);
                        else if (voucher.TypeVoucher.Equals("amount", StringComparison.OrdinalIgnoreCase))
                            discount = voucher.ValueVoucher;

                        discount = Math.Clamp(discount, 0m, subtotal);
                        voucher.SoLuong -= 1;
                        _db.Update(voucher);
                    }
                }

                int tongTien = (int)Math.Clamp(subtotal - discount, 0m, int.MaxValue);
                string hoTenKhach = cartItems.FirstOrDefault()?.TenKhachHang ?? string.Empty;
                var maDon = TaoMaDonHang();

                // Tạo OrderVoucher nếu có voucher
                if (!string.IsNullOrWhiteSpace(req.DiscountCode))
                {
                    orderVoucher = new OrderVoucher
                    {
                        MaDonHang = maDon,
                        VoucherId = req.DiscountCode
                    };
                    await _db.AddAsync(orderVoucher, ct);
                }

                var order = new OrderList
                {
                    MaDonHang = maDon,
                    IdKhachHang = req.CustomerId,
                    HoTenKhachHang = hoTenKhach,
                    NgayTaoDon = DateTime.Now,
                    TrangThaiDonHang = OrderStatusCode.Pending.ToLabel(),
                    TongTien = tongTien,
                    PurchaseLists = cartItems.Select(ci => new PurchaseList
                    {
                        MaDonHang = maDon,
                        TenKhachHang = hoTenKhach,
                        MaSanPham = ci.ProductId,
                        TenSanPham = ci.TenSanPham,
                        AnhSanPham = ci.AnhSanPham,
                        Size = ci.Size,
                        SoLuong = ci.SoLuong,
                        Price = ci.Price,
                        ThoiGianMua = DateTime.Now
                    }).ToList()
                };

                _db.OrderLists.Add(order);

                // ====== CẬP NHẬT TỒN KHO & ĐÃ BÁN ======
                // 1) Lấy trước toàn bộ size rows cần dùng
                var productIds = cartGroups.Select(g => g.ProductId).Distinct().ToList();
                var sizes = cartGroups.Select(g => g.Size).Distinct().ToList();

                var sizeRows = await _db.Sizes
                    .Where(s => productIds.Contains(s.ProductId) && sizes.Contains(s.Sizes))
                    .ToListAsync(ct);

                // 2) Kiểm tra tồn kho cho tất cả items
                foreach (var g in cartGroups)
                {
                    var sizeRow = sizeRows.FirstOrDefault(s => s.ProductId == g.ProductId && s.Sizes == g.Size);
                    if (sizeRow == null)
                        throw new InvalidOperationException($"Không tìm thấy Size '{g.Size}' của sản phẩm '{g.ProductId}'.");

                    if (sizeRow.Inventory < g.TotalQty)
                        throw new InvalidOperationException($"Sản phẩm {g.ProductId} size {g.Size} không đủ tồn kho (còn {sizeRow.Inventory}, cần {g.TotalQty}).");
                }

                // 3) Cập nhật Size.Inventory / Size.QuantitySell
                foreach (var g in cartGroups)
                {
                    var sizeRow = sizeRows.First(s => s.ProductId == g.ProductId && s.Sizes == g.Size);
                    sizeRow.Inventory -= g.TotalQty;
                    sizeRow.QuantitySell += g.TotalQty;
                    _db.Sizes.Update(sizeRow);
                }

                // 4) Cập nhật ProductList.QuantitySell (tổng theo product)
                var soldByProduct = cartGroups
                    .GroupBy(x => x.ProductId)
                    .Select(gr => new { ProductId = gr.Key, TotalSold = gr.Sum(x => x.TotalQty) })
                    .ToList();

                var products = await _db.ProductLists
                    .Where(p => productIds.Contains(p.ProductId))
                    .ToListAsync(ct);

                foreach (var p in products)
                {
                    var addSold = soldByProduct.First(x => x.ProductId == p.ProductId).TotalSold;
                    p.QuantitySell += addSold;
                    p.UpdatedAt = DateTime.Now;
                    _db.ProductLists.Update(p);
                }

                // ===== Xoá giỏ sau khi tạo đơn =====
                _db.Carts.RemoveRange(cartItems);

                await _db.SaveChangesAsync(ct);
                await trx.CommitAsync(ct);

                return new CheckoutResultModel
                {
                    Success = true,
                    Message = "Tạo đơn hàng thành công.",
                    OrderId = order.MaDonHang,
                    Subtotal = subtotal,
                    Discount = discount,
                    Total = order.TongTien,
                    RepricedItems = repriced
                };
            }
            catch (Exception ex)
            {
                await trx.RollbackAsync(ct);
                return new CheckoutResultModel
                {
                    Success = false,
                    Message = "Có lỗi khi tạo đơn hàng: " + ex.Message
                };
            }
        }


        private async Task<List<RepricedItemsModel>> RepriceCartIfNeededAsync(List<Cart> cartItems, CancellationToken ct)
        {
            var now = DateTime.UtcNow;
            var repriced = new List<RepricedItemsModel>();

            var needCheck = cartItems
                .Where(c =>
                    c.IsPriceStale
                    || !c.LastCheckedAt.HasValue
                    || (now - c.LastCheckedAt.Value).TotalHours > LOCK_HOURS)
                .ToList();

            if (needCheck.Count == 0)
                return repriced;

            // Chỉ reprice nếu đã hết lock window
            var needRepriceProductIds = needCheck
                .Where(c => c.CreatedAt != default && (now - c.CreatedAt).TotalHours > LOCK_HOURS)
                .Select(c => c.ProductId)
                .Distinct()
                .ToList();

            if (needRepriceProductIds.Count == 0)
            {
                foreach (var c in needCheck)
                {
                    c.IsPriceStale = false;
                    c.LastCheckedAt = now;
                }
                await _db.SaveChangesAsync(ct);
                return repriced;
            }

            // Giá hiện tại từ ProductList
            var priceMap = await _db.ProductLists
                .Where(p => needRepriceProductIds.Contains(p.ProductId))
                .Select(p => new { p.ProductId, p.Price })
                .ToDictionaryAsync(x => x.ProductId, x => (decimal)x.Price, ct);

            foreach (var c in cartItems.Where(ci => needRepriceProductIds.Contains(ci.ProductId)))
            {
                var oldPrice = (decimal)c.Price;
                if (priceMap.TryGetValue(c.ProductId, out var newPrice) && newPrice != oldPrice)
                {
                    c.OriginalPrice ??= (double)oldPrice;
                    c.Price = (double)newPrice;

                    repriced.Add(new RepricedItemsModel
                    {
                        ProductId = c.ProductId,
                        Size = c.Size,
                        OldPrice = oldPrice,
                        NewPrice = newPrice
                    });
                }

                c.IsPriceStale = false;
                c.LastCheckedAt = now;
            }

            await _db.SaveChangesAsync(ct);
            return repriced;
        }
    }
}
