using Microsoft.EntityFrameworkCore;
using WebsiteBanGiay.Entities;
using WebsiteBanGiay.Models;
using WebsiteBanGiay.Enums;
using WebsiteBanGiay.Helpers;

namespace WebsiteBanGiay.Services
{
    public class OrderService : IOrderService
    {
        private readonly QuanLyBanGiayContext _context;
        private readonly ILogger<OrderService> _logger;

        public OrderService(QuanLyBanGiayContext context, ILogger<OrderService> logger)
        {
            _context = context;
            _logger = logger;
        }

        public async Task<OrderResponseModel> CreateOrderAsync(OrderRequestModel req, CancellationToken ct = default)
        {
            if (req.Items == null || req.Items.Count == 0)
                return new OrderResponseModel { Success = false, Message = "Giỏ hàng trống." };

            string maDon = $"DH{DateTime.UtcNow:yyyyMMdd}-{Random.Shared.Next(100000, 999999)}";
            var now = DateTime.Now;

            await using var tx = await _context.Database.BeginTransactionAsync(ct);

            try
            {
                // 1. Tính subtotal
                double subtotal = req.Items.Sum(i => i.Price * i.SoLuong);
                double discount = 0;
                OrderVoucher? orderVoucher = null;

                // 2. Xử lý voucher
                if(!string.IsNullOrWhiteSpace(req.VoucherId))
                {
                    var voucherUser = await _context.VoucherUser
                        .Include(vu => vu.Voucher)
                        .FirstOrDefaultAsync(vu => vu.CustomerId == req.IdKhachHang
                                                   && vu.VoucherId == req.VoucherId
                                                   && vu.Status == 1, ct);

                    if (voucherUser == null)
                        return new OrderResponseModel
                        {
                            Success = false,
                            Message = "Voucher đã được sử dụng hoặc không hợp lệ."
                        };

                    var voucher = voucherUser.Voucher;

                    // Tính discount
                    if (voucher.TypeVoucher == "percent")
                        discount = subtotal * (double)voucher.ValueVoucher / 100.0;
                    else if (voucher.TypeVoucher == "amount")
                        discount = (double)voucher.ValueVoucher;

                    discount = Math.Min(discount, subtotal);

                    // Đánh dấu voucher đã dùng
                    voucherUser.Status = 0;
        
                    _context.Update(voucherUser);

                    // Thêm bản ghi OrderVoucher
                    orderVoucher = new OrderVoucher
                    {
                        MaDonHang = maDon,
                        VoucherId = voucher.VoucherId
                    };
                    await _context.AddAsync(orderVoucher, ct);
                }

                double total = subtotal - discount;

                // 3. Tạo OrderList
                var order = new OrderList
                {
                    MaDonHang = maDon,
                    IdKhachHang = req.IdKhachHang,
                    HoTenKhachHang = req.HoTenKhachHang,
                    NgayTaoDon = now,
                    TrangThaiDonHang = OrderStatusCode.Pending.ToLabel(),
                    TongTien = (int)Math.Round(total)
                };
                await _context.AddAsync(order, ct);

                // 4. Tạo PurchaseList + trừ tồn kho + cộng đã bán
                foreach (var item in req.Items)
                {
                    var productSize = await _context.Sizes
                        .FirstOrDefaultAsync(p => p.ProductId == item.MaSanPham && p.Sizes == item.Size, ct);

                    if (productSize == null)
                        return new OrderResponseModel
                        {
                            Success = false,
                            Message = $"Sản phẩm {item.TenSanPham} size {item.Size} không tồn tại."
                        };

                    productSize.Inventory -= item.SoLuong;
                    productSize.QuantitySell += item.SoLuong;
                    _context.Update(productSize);

                    var purchase = new PurchaseList
                    {
                        MaDonHang = maDon,
                        TenKhachHang = req.HoTenKhachHang,
                        MaSanPham = item.MaSanPham,
                        TenSanPham = item.TenSanPham,
                        AnhSanPham = item.AnhSanPham,
                        Size = item.Size,
                        SoLuong = item.SoLuong,
                        Price = item.Price,
                        ThoiGianMua = now
                    };
                    await _context.AddAsync(purchase, ct);
                }

                await _context.SaveChangesAsync(ct);
                await tx.CommitAsync(ct);

                return new OrderResponseModel
                {
                    Success = true,
                    Message = "Đặt hàng thành công.",
                    MaDonHang = maDon,
                    TongTien = Convert.ToInt32(total)
                };
            }
            catch (Exception ex)
            {
                await tx.RollbackAsync(ct);
                _logger.LogError(ex, "Lỗi tạo đơn hàng");
                return new OrderResponseModel
                {
                    Success = false,
                    Message = "Lỗi khi đặt hàng: " + ex.Message
                };
            }
        }
    }
}
