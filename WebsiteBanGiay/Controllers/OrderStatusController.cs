using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WebsiteBanGiay.Entities;
using WebsiteBanGiay.Enums;
using WebsiteBanGiay.Helpers;

namespace WebsiteBanGiay.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class OrderStatusController : ControllerBase
    {
        private readonly QuanLyBanGiayContext _context;

        public OrderStatusController(QuanLyBanGiayContext context)
        {
            _context = context;
        }

        // API chuyển trạng thái từ "Chờ xác nhận" sang "Xác nhận"
        [HttpPatch("{orderId}/confirm")]
        public async Task<IActionResult> ConfirmOrder(string orderId, CancellationToken ct = default)
        {
            var order = await _context.OrderLists
                .FirstOrDefaultAsync(o => o.MaDonHang == orderId, ct);

            if (order == null)
            {
                return NotFound(new
                {
                    success = false,
                    message = "Không tìm thấy đơn hàng"
                });
            }

            // Kiểm tra trạng thái hiện tại
            if (order.TrangThaiDonHang != OrderStatusCode.Pending.ToLabel())
            {
                return BadRequest(new
                {
                    success = false,
                    message = $"Không thể xác nhận đơn hàng. Trạng thái hiện tại: {order.TrangThaiDonHang}",
                    currentStatus = order.TrangThaiDonHang
                });
            }

            // Cập nhật trạng thái
            order.TrangThaiDonHang = OrderStatusCode.Confirmed.ToLabel();
            _context.Entry(order).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync(ct);
                return Ok(new
                {
                    success = true,
                    message = "Đã xác nhận đơn hàng thành công",
                    orderId = order.MaDonHang,
                    newStatus = order.TrangThaiDonHang
                });
            }
            catch (DbUpdateException dbEx)
            {
                return StatusCode(500, new
                {
                    success = false,
                    message = "Lỗi khi cập nhật trạng thái đơn hàng",
                    error = dbEx.Message,
                    innerError = dbEx.InnerException?.Message
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    success = false,
                    message = "Lỗi khi cập nhật trạng thái đơn hàng",
                    error = ex.Message,
                    innerError = ex.InnerException?.Message
                });
            }
        }

        // API chuyển trạng thái từ "Xác nhận" sang "Đang giao hàng"
        [HttpPatch("{orderId}/ship")]
        public async Task<IActionResult> ShipOrder(string orderId, CancellationToken ct = default)
        {
            var order = await _context.OrderLists
                .FirstOrDefaultAsync(o => o.MaDonHang == orderId, ct);

            if (order == null)
            {
                return NotFound(new
                {
                    success = false,
                    message = "Không tìm thấy đơn hàng"
                });
            }

            // Kiểm tra trạng thái hiện tại
            if (order.TrangThaiDonHang != OrderStatusCode.Confirmed.ToLabel())
            {
                return BadRequest(new
                {
                    success = false,
                    message = $"Không thể chuyển sang trạng thái giao hàng. Trạng thái hiện tại: {order.TrangThaiDonHang}",
                    currentStatus = order.TrangThaiDonHang
                });
            }

            // Cập nhật trạng thái
            order.TrangThaiDonHang = OrderStatusCode.Shipping.ToLabel();
            _context.Entry(order).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync(ct);
                return Ok(new
                {
                    success = true,
                    message = "Đơn hàng đã chuyển sang trạng thái đang giao hàng",
                    orderId = order.MaDonHang,
                    newStatus = order.TrangThaiDonHang
                });
            }
            catch (DbUpdateException dbEx)
            {
                return StatusCode(500, new
                {
                    success = false,
                    message = "Lỗi khi cập nhật trạng thái đơn hàng",
                    error = dbEx.Message,
                    innerError = dbEx.InnerException?.Message
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    success = false,
                    message = "Lỗi khi cập nhật trạng thái đơn hàng",
                    error = ex.Message,
                    innerError = ex.InnerException?.Message
                });
            }
        }

        // API chuyển trạng thái từ "Đang giao hàng" sang "Hoàn tất"
        [HttpPatch("{orderId}/complete")]
        public async Task<IActionResult> CompleteOrder(string orderId, CancellationToken ct = default)
        {
            var order = await _context.Set<OrderList>()
                .FirstOrDefaultAsync(o => o.MaDonHang == orderId, ct);

            if (order == null)
            {
                return NotFound(new
                {
                    success = false,
                    message = "Không tìm thấy đơn hàng"
                });
            }

            // Kiểm tra trạng thái hiện tại
            if (order.TrangThaiDonHang != OrderStatusCode.Shipping.ToLabel())
            {
                return BadRequest(new
                {
                    success = false,
                    message = $"Không thể hoàn tất đơn hàng. Trạng thái hiện tại: {order.TrangThaiDonHang}",
                    currentStatus = order.TrangThaiDonHang
                });
            }

            // Cập nhật trạng thái
            order.TrangThaiDonHang = OrderStatusCode.Completed.ToLabel();

            try
            {
                await _context.SaveChangesAsync(ct);
                return Ok(new
                {
                    success = true,
                    message = "Đơn hàng đã hoàn tất",
                    orderId = order.MaDonHang,
                    newStatus = order.TrangThaiDonHang
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    success = false,
                    message = "Lỗi khi cập nhật trạng thái đơn hàng",
                    error = ex.Message
                });
            }
        }

        // API hủy đơn hàng (từ "Chờ xác nhận" hoặc "Xác nhận" sang "Đã hủy")
        [HttpPatch("{orderId}/cancel")]
        public async Task<IActionResult> CancelOrder(string orderId, CancellationToken ct = default)
        {
            var order = await _context.Set<OrderList>()
                .FirstOrDefaultAsync(o => o.MaDonHang == orderId, ct);

            if (order == null)
            {
                return NotFound(new
                {
                    success = false,
                    message = "Không tìm thấy đơn hàng"
                });
            }

            // Kiểm tra trạng thái hiện tại - chỉ cho phép hủy từ 2 trạng thái này
            var allowedStatuses = new[]
            {
                OrderStatusCode.Pending.ToLabel(),      // Chờ xác nhận
                OrderStatusCode.Confirmed.ToLabel()     // Xác nhận
            };

            if (!allowedStatuses.Contains(order.TrangThaiDonHang))
            {
                return BadRequest(new
                {
                    success = false,
                    message = $"Không thể hủy đơn hàng ở trạng thái hiện tại: {order.TrangThaiDonHang}",
                    currentStatus = order.TrangThaiDonHang,
                    note = "Chỉ có thể hủy đơn hàng ở trạng thái: Chờ xác nhận hoặc Xác nhận"
                });
            }

            // Lưu trạng thái cũ để trả về thông tin
            var oldStatus = order.TrangThaiDonHang;

            // Cập nhật trạng thái
            order.TrangThaiDonHang = OrderStatusCode.Cancelled.ToLabel();

            try
            {
                await _context.SaveChangesAsync(ct);
                return Ok(new
                {
                    success = true,
                    message = "Đã hủy đơn hàng thành công",
                    orderId = order.MaDonHang,
                    oldStatus = oldStatus,
                    newStatus = order.TrangThaiDonHang
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    success = false,
                    message = "Lỗi khi hủy đơn hàng",
                    error = ex.Message
                });
            }
        }

        // API lấy thông tin trạng thái đơn hàng
        [HttpGet("{orderId}/status")]
        public async Task<IActionResult> GetOrderStatus(string orderId, CancellationToken ct = default)
        {
            var order = await _context.Set<OrderList>()
                .AsNoTracking()
                .FirstOrDefaultAsync(o => o.MaDonHang == orderId, ct);

            if (order == null)
            {
                return NotFound(new
                {
                    success = false,
                    message = "Không tìm thấy đơn hàng"
                });
            }

            return Ok(new
            {
                success = true,
                orderId = order.MaDonHang,
                status = order.TrangThaiDonHang,
                customerName = order.HoTenKhachHang,
                orderDate = order.NgayTaoDon,
                totalAmount = order.TongTien
            });
        }
    }
}
