using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WebsiteBanGiay.Entities;
using WebsiteBanGiay.Models.Statistics;
using WebsiteBanGiay.Enums;
using WebsiteBanGiay.Helpers;

namespace WebsiteBanGiay.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class StatisticsController : ControllerBase
    {
        private readonly ILogger<StatisticsController> _logger;
        private readonly QuanLyBanGiayContext _context;

        public StatisticsController(ILogger<StatisticsController> logger, QuanLyBanGiayContext context)
        {
            _logger = logger;
            _context = context;
        }


        // Lấy danh sách đơn hàng của user hiện tại
        [HttpGet("my_list_orders")]
        [Authorize]
        public async Task<ActionResult<object>> GetListOrdersByUser(
            [FromQuery] string? status,          // trạng thái (pending, paid, refunded, ...)
            [FromQuery] int page = 1,            // số trang hiện tại
            [FromQuery] int pageSize = 10,       // số bản ghi / trang
            CancellationToken ct = default)
        {
            var userIdStr = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (string.IsNullOrWhiteSpace(userIdStr))
                return Unauthorized(new { Success = false, Message = "Người dùng không tồn tại!" });

            int userId = int.Parse(userIdStr);

            // Chuẩn hoá giá trị phân trang
            if (page < 1) page = 1;
            if (pageSize < 1) pageSize = 10;
            if (pageSize > 100) pageSize = 100;

            // Base query: đơn hàng của user và chỉ trạng thái hợp lệ
            var q = _context.OrderLists
                .AsNoTracking()
                .Where(o => o.IdKhachHang == userId &&
                            OrderStatusMap.AllLabels().Contains(o.TrangThaiDonHang));

            // Lọc theo trạng thái (status)
            if (!string.IsNullOrWhiteSpace(status))
            {
                if (!OrderStatusMap.TryParseCode(status, out var code))
                    return BadRequest(new { Success = false, Message = "Trạng thái không hợp lệ." });

                var label = code.ToLabel(); // ví dụ: "Đang giao hàng"
                q = q.Where(o => o.TrangThaiDonHang == label);
            }

            // Đếm tổng số đơn
            var total = await q.CountAsync(ct);
            var totalPages = (int)Math.Ceiling(total / (double)pageSize);
            if (totalPages == 0) totalPages = 1;
            if (page > totalPages) page = totalPages;

            // Tổng tiền toàn bộ đơn hàng trong filter
            var totalAmount = await q.SumAsync(o => (int?)o.TongTien, ct) ?? 0;

            // Danh sách đơn
            var orders = await q
                .OrderByDescending(o => o.NgayTaoDon)
                .Skip((page - 1) * pageSize)
                .Take(pageSize)
                .Select(o => new StatisticOrderSummaryModel
                {
                    MaDonHang = o.MaDonHang,
                    NgayTaoDon = o.NgayTaoDon,
                    TrangThaiDonHang = o.TrangThaiDonHang,
                    TongTien = o.TongTien
                })
                .ToListAsync(ct);

            // Trả về dữ liệu chuẩn
            return Ok(new
            {
                Success = true,
                Page = page,
                PageSize = pageSize,
                Total = total,
                TotalPages = totalPages,
                TotalAmount = totalAmount,
                Orders = orders
            });
        }


        // lấy chi tiết đơn hàng
        [HttpGet("my/{maDonHang}")]
        [Authorize]
        public async Task<ActionResult<StatisticOrderDetailModel>> GetMyOrderDetail(string maDonHang, CancellationToken ct = default)
        {
            var userIdStr = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (string.IsNullOrWhiteSpace(userIdStr))
                return Unauthorized(new { Success = false, Message = "Người dùng không tồn tại!" });
            int userId = int.Parse(userIdStr);

            // Lọc theo mã đơn + đúng chủ sở hữu, project thẳng sang DTO
            var order = await _context.OrderLists
                .AsNoTracking()
                .Where(o => o.MaDonHang == maDonHang && o.IdKhachHang == userId)
                .Select(o => new StatisticOrderDetailModel
                {
                    MaDonHang = o.MaDonHang,
                    NgayTaoDon = o.NgayTaoDon,
                    TrangThaiDonHang = o.TrangThaiDonHang,
                    TongTien = o.TongTien, // đã có sẵn trong OrderList
                    Items = o.PurchaseLists.Select(p => new StatisticOrderItemModel
                    {
                        ProductId = p.MaSanPham,                 // ✅ đúng tên cột
                        ProductName = p.TenSanPham,                // ✅ đúng tên cột
                        Quantity = p.SoLuong,                   // ✅ đúng tên cột
                        UnitPrice = Math.Round((decimal)p.Price, 2), // ✅ chuẩn tiền (DB còn double)
                        Image = p.AnhSanPham,                // ✅ map thêm cho FE
                        Size = p.Size                       // ✅ map thêm cho FE
                    }).ToList()
                })
                .FirstOrDefaultAsync(ct);

            if (order == null)
                return NotFound(new { Success = false, Message = "Không tìm thấy đơn hàng." });

            return Ok(order);
        }

        // (Tuỳ chọn) Endpoint trả danh sách option trạng thái cho FE render dropdown
        [HttpGet("status-options")]
        [Authorize]
        public ActionResult<IEnumerable<object>> GetStatusOptions()
        {
            var options = OrderStatusMap.Options()
                .Select(o => new { Code = o.code, Label = o.label });
            return Ok(options);
        }

        
        //Thống kê tổng quan (dashboard)

    }
}
