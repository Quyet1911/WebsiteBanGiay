using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using WebsiteBanGiay.Entities;
using WebsiteBanGiay.Enums;
using WebsiteBanGiay.Helpers;
using Microsoft.EntityFrameworkCore;
using System.Linq;

namespace WebsiteBanGiay.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CancelledOrderController : ControllerBase
    {
        private readonly QuanLyBanGiayContext _context;
        private readonly ILogger<CancelledOrderController> _logger;
        public CancelledOrderController(QuanLyBanGiayContext context, ILogger<CancelledOrderController> logger)
        {
            _context = context;
            _logger = logger;
        }


        [HttpDelete("{maDonHang}")]
        [Authorize]
        public async Task<IActionResult> CancelMyOrderAndRollbackInventory(string maDonHang, CancellationToken ct = default)
        {
            var userIdStr = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (string.IsNullOrWhiteSpace(userIdStr))
                return Unauthorized(new { Success = false, Message = "Người dùng không tồn tại!" });
            int userId = int.Parse(userIdStr);

            // 1) Load đơn + items của chính user
            var order = await _context.OrderLists
                .Include(o => o.PurchaseLists)
                .FirstOrDefaultAsync(o => o.MaDonHang == maDonHang && o.IdKhachHang == userId, ct);

            if (order == null)
                return NotFound(new { Success = false, Message = "Không tìm thấy đơn hàng." });

            // 2) Chỉ cho phép hủy khi trạng thái còn hủy được (Chờ xác nhận, Xác nhận, Đang xử lý)
            var allowedStatuses = new[]
            {
                OrderStatusCode.Pending.ToLabel(),      // Chờ xác nhận
                OrderStatusCode.Confirmed.ToLabel(),    // Xác nhận
                OrderStatusCode.Processing.ToLabel()    // Đang xử lý
            };

            if (!allowedStatuses.Contains(order.TrangThaiDonHang))
                return Conflict(new { Success = false, Message = "Đơn hàng ở trạng thái hiện tại không thể hủy." });


            // 3) Gom nhóm số lượng theo (MaSanPham, Size) để rollback tồn + đã bán theo size
            var byProductSize = order.PurchaseLists
                .GroupBy(x => new { x.MaSanPham, x.Size })
                .Select(g => new
                {
                    ProductId = g.Key.MaSanPham,
                    Sizes = g.Key.Size,
                    Quantity = g.Sum(i => i.SoLuong)
                })
                .ToList();

            // Gom theo MaSanPham để trừ ProductList.QuantitySell (tổng đã bán theo product)
            var byProduct = byProductSize
                .GroupBy(x => x.ProductId)
                .Select(g => new { ProductId = g.Key, Quantity = g.Sum(i => i.Quantity) })
                .ToList();

            using var trx = await _context.Database.BeginTransactionAsync(ct);
            try
            {
                // 4) Cập nhật bảng Size: Inventory += qty; QuantitySell = max(0, QuantitySell - qty)
                var prodIds = byProduct.Select(p => p.ProductId).Distinct().ToList();

                // Lấy tất cả hàng size liên quan 1 lần
                var allSizes = await _context.Sizes
                    .Where(s => prodIds.Contains(s.ProductId))
                    .ToListAsync(ct);

                // Tạo từ điển để tra nhanh theo (ProductId, Sizes)
                // So sánh size theo đúng phân biệt (nếu cần không phân biệt hoa thường, dùng StringComparer.OrdinalIgnoreCase)
                var sizeMap = allSizes.ToDictionary(
                    s => (s.ProductId, s.Sizes),
                    s => s
                );

                foreach (var grp in byProductSize)
                {
                    if (sizeMap.TryGetValue((grp.ProductId, grp.Sizes), out var row))
                    {
                        row.Inventory += grp.Quantity;
                        var newSold = row.QuantitySell - grp.Quantity;
                        row.QuantitySell = newSold < 0 ? 0 : newSold;
                    }
                    // Nếu không tìm thấy size tương ứng thì bỏ qua (hoặc log để kiểm tra dữ liệu)
                }
                await _context.SaveChangesAsync(ct);

                // 5) Cập nhật ProductList.QuantitySell (tổng đã bán theo product)
                var products = await _context.ProductLists
                    .Where(p => prodIds.Contains(p.ProductId))
                    .ToListAsync(ct);

                var prodMap = products.ToDictionary(p => p.ProductId, p => p);
                foreach (var p in byProduct)
                {
                    if (prodMap.TryGetValue(p.ProductId, out var prod))
                    {
                        var newSold = prod.QuantitySell - p.Quantity;
                        prod.QuantitySell = newSold < 0 ? 0 : newSold;
                    }
                }
                await _context.SaveChangesAsync(ct);

                // 6) Cập nhật trạng thái đơn hàng thành "Đã hủy" (KHÔNG xóa đơn)
                order.TrangThaiDonHang = OrderStatusCode.Cancelled.ToLabel();
                _context.Entry(order).State = EntityState.Modified;
                await _context.SaveChangesAsync(ct);

                await trx.CommitAsync(ct);
                return Ok(new { Success = true, Message = "Đã hủy đơn hàng thành công. Tồn kho và đã bán đã được cập nhật." });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Cancel order failed: {Order}", maDonHang);
                await trx.RollbackAsync(ct);
                return StatusCode(500, new { Success = false, Message = "Có lỗi xảy ra khi hủy đơn hàng." });
            }
        }
    }
}

