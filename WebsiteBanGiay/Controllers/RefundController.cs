using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using WebsiteBanGiay.Entities;
using WebsiteBanGiay.Enums;
using WebsiteBanGiay.Helpers;
using WebsiteBanGiay.Models;

namespace WebsiteBanGiay.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class RefundController : ControllerBase
    {
        private readonly QuanLyBanGiayContext _context;
        private readonly ILogger<RefundController> _logger;

        public RefundController(QuanLyBanGiayContext context, ILogger<RefundController> logger)
        {
            _context = context;
            _logger = logger;
        }

        // API User yêu cầu hoàn trả
        // POST: api/Refund/request
        [HttpPost("request")]
        [Authorize]
        public async Task<ActionResult<RefundResponseModel>> RequestRefund(
            [FromBody] RefundRequestModel req,
            CancellationToken ct = default)
        {
            try
            {
                // Validate request body
                if (req == null)
                {
                    _logger.LogWarning("RequestRefund: Request body is null");
                    return BadRequest(new RefundResponseModel
                    {
                        Success = false,
                        Message = "Request body không hợp lệ"
                    });
                }

                if (string.IsNullOrWhiteSpace(req.MaDonHang))
                {
                    _logger.LogWarning("RequestRefund: MaDonHang is empty");
                    return BadRequest(new RefundResponseModel
                    {
                        Success = false,
                        Message = "Mã đơn hàng không được để trống"
                    });
                }

                if (string.IsNullOrWhiteSpace(req.RefundReason))
                {
                    _logger.LogWarning("RequestRefund: RefundReason is empty for order {OrderId}", req.MaDonHang);
                    return BadRequest(new RefundResponseModel
                    {
                        Success = false,
                        Message = "Lý do hoàn trả không được để trống"
                    });
                }

                // Lấy user ID từ token
                var userIdStr = User.FindFirstValue(ClaimTypes.NameIdentifier);
                if (string.IsNullOrWhiteSpace(userIdStr))
                {
                    _logger.LogWarning("RequestRefund: User ID claim not found");
                    return Unauthorized(new RefundResponseModel
                    {
                        Success = false,
                        Message = "Người dùng không tồn tại"
                    });
                }

                int userId = int.Parse(userIdStr);
                _logger.LogInformation("RequestRefund: User {UserId} requesting refund for order {OrderId}", userId, req.MaDonHang);

                // Tìm đơn hàng
                var order = await _context.OrderLists
                    .FirstOrDefaultAsync(o => o.MaDonHang == req.MaDonHang && o.IdKhachHang == userId, ct);

                if (order == null)
                {
                    _logger.LogWarning("RequestRefund: Order {OrderId} not found for user {UserId}", req.MaDonHang, userId);
                    return NotFound(new RefundResponseModel
                    {
                        Success = false,
                        Message = "Không tìm thấy đơn hàng"
                    });
                }

                _logger.LogInformation("RequestRefund: Found order {OrderId} with status '{Status}'", order.MaDonHang, order.TrangThaiDonHang);

                // Kiểm tra trạng thái hiện tại phải là "Hoàn tất"
                var completedStatus = OrderStatusCode.Completed.ToLabel();
                _logger.LogInformation("RequestRefund: Comparing status '{CurrentStatus}' with expected '{ExpectedStatus}'",
                    order.TrangThaiDonHang, completedStatus);

                if (order.TrangThaiDonHang != completedStatus)
                {
                    _logger.LogWarning("RequestRefund: Order {OrderId} has invalid status for refund: {Status}",
                        req.MaDonHang, order.TrangThaiDonHang);
                    return BadRequest(new RefundResponseModel
                    {
                        Success = false,
                        Message = $"Chỉ có thể yêu cầu hoàn trả đơn hàng đã hoàn tất. Trạng thái hiện tại: {order.TrangThaiDonHang}"
                    });
                }

                // Cập nhật trạng thái và lý do
                var pendingRefundStatus = OrderStatusCode.PendingRefund.ToLabel();
                _logger.LogInformation("RequestRefund: Updating order {OrderId} status from '{OldStatus}' to '{NewStatus}'",
                    order.MaDonHang, order.TrangThaiDonHang, pendingRefundStatus);

                order.TrangThaiDonHang = pendingRefundStatus;
                order.RefundReason = req.RefundReason;

                _context.Entry(order).State = EntityState.Modified;

                _logger.LogInformation("RequestRefund: Saving changes to database for order {OrderId}", order.MaDonHang);
                await _context.SaveChangesAsync(ct);
                _logger.LogInformation("RequestRefund: Successfully saved changes for order {OrderId}", order.MaDonHang);

                return Ok(new RefundResponseModel
                {
                    Success = true,
                    Message = "Yêu cầu hoàn trả đã được gửi thành công",
                    MaDonHang = order.MaDonHang,
                    NewStatus = order.TrangThaiDonHang
                });
            }
            catch (DbUpdateException dbEx)
            {
                var orderId = req?.MaDonHang ?? "unknown";
                var innerMsg = dbEx.InnerException?.Message ?? "No inner exception";

                _logger.LogError(dbEx, "DbUpdate Error for order {OrderId}. Message: {Message}. Inner: {InnerException}",
                    orderId, dbEx.Message, innerMsg);

                return StatusCode(500, new RefundResponseModel
                {
                    Success = false,
                    Message = $"Lỗi database: {innerMsg}",
                });
            }
            catch (Exception ex)
            {
                var orderId = req?.MaDonHang ?? "unknown";
                _logger.LogError(ex, "Error requesting refund for order {OrderId}. Exception: {ExceptionMessage}",
                    orderId, ex.Message);

                return StatusCode(500, new RefundResponseModel
                {
                    Success = false,
                    Message = $"Lỗi khi yêu cầu hoàn trả: {ex.Message}",
                });
            }
        }

        // API Admin xác nhận hoàn trả
        // PATCH: api/Refund/{orderId}/approve
        [HttpPatch("{orderId}/approve")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<RefundResponseModel>> ApproveRefund(
            string orderId,
            CancellationToken ct = default)
        {
            try
            {
                var order = await _context.OrderLists
                    .FirstOrDefaultAsync(o => o.MaDonHang == orderId, ct);

                if (order == null)
                    return NotFound(new RefundResponseModel
                    {
                        Success = false,
                        Message = "Không tìm thấy đơn hàng"
                    });

                // Kiểm tra trạng thái hiện tại phải là "Chờ xác nhận hoàn trả"
                if (order.TrangThaiDonHang != OrderStatusCode.PendingRefund.ToLabel())
                    return BadRequest(new RefundResponseModel
                    {
                        Success = false,
                        Message = $"Chỉ có thể xác nhận đơn hàng đang chờ xác nhận hoàn trả. Trạng thái hiện tại: {order.TrangThaiDonHang}"
                    });

                // Cập nhật trạng thái thành "Hoàn trả"
                order.TrangThaiDonHang = OrderStatusCode.Refunded.ToLabel();
                _context.Entry(order).State = EntityState.Modified;

                await _context.SaveChangesAsync(ct);

                return Ok(new RefundResponseModel
                {
                    Success = true,
                    Message = "Đã xác nhận hoàn trả đơn hàng",
                    MaDonHang = order.MaDonHang,
                    NewStatus = order.TrangThaiDonHang
                });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error approving refund for order {OrderId}", orderId);
                return StatusCode(500, new RefundResponseModel
                {
                    Success = false,
                    Message = "Lỗi khi xác nhận hoàn trả"
                });
            }
        }

        // API Admin từ chối hoàn trả
        // PATCH: api/Refund/{orderId}/reject
        [HttpPatch("{orderId}/reject")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<RefundResponseModel>> RejectRefund(
            string orderId,
            CancellationToken ct = default)
        {
            try
            {
                var order = await _context.OrderLists
                    .FirstOrDefaultAsync(o => o.MaDonHang == orderId, ct);

                if (order == null)
                    return NotFound(new RefundResponseModel
                    {
                        Success = false,
                        Message = "Không tìm thấy đơn hàng"
                    });

                // Kiểm tra trạng thái hiện tại phải là "Chờ xác nhận hoàn trả"
                if (order.TrangThaiDonHang != OrderStatusCode.PendingRefund.ToLabel())
                    return BadRequest(new RefundResponseModel
                    {
                        Success = false,
                        Message = $"Chỉ có thể từ chối đơn hàng đang chờ xác nhận hoàn trả. Trạng thái hiện tại: {order.TrangThaiDonHang}"
                    });

                // Cập nhật trạng thái quay lại "Hoàn tất"
                order.TrangThaiDonHang = OrderStatusCode.Completed.ToLabel();
                // Giữ nguyên RefundReason để lưu lại lịch sử (hoặc có thể xóa nếu muốn)

                _context.Entry(order).State = EntityState.Modified;
                await _context.SaveChangesAsync(ct);

                return Ok(new RefundResponseModel
                {
                    Success = true,
                    Message = "Đã từ chối hoàn trả đơn hàng",
                    MaDonHang = order.MaDonHang,
                    NewStatus = order.TrangThaiDonHang
                });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error rejecting refund for order {OrderId}", orderId);
                return StatusCode(500, new RefundResponseModel
                {
                    Success = false,
                    Message = "Lỗi khi từ chối hoàn trả"
                });
            }
        }

        // API Xem lý do hoàn trả
        // GET: api/Refund/{orderId}/reason
        [HttpGet("{orderId}/reason")]
        [Authorize]
        public async Task<ActionResult<object>> GetRefundReason(
            string orderId,
            CancellationToken ct = default)
        {
            try
            {
                var order = await _context.OrderLists
                    .AsNoTracking()
                    .Where(o => o.MaDonHang == orderId)
                    .Select(o => new
                    {
                        o.MaDonHang,
                        o.TrangThaiDonHang,
                        o.RefundReason
                    })
                    .FirstOrDefaultAsync(ct);

                if (order == null)
                    return NotFound(new
                    {
                        success = false,
                        message = "Không tìm thấy đơn hàng"
                    });

                return Ok(new
                {
                    success = true,
                    maDonHang = order.MaDonHang,
                    trangThaiDonHang = order.TrangThaiDonHang,
                    refundReason = order.RefundReason ?? "Không có lý do hoàn trả"
                });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error getting refund reason for order {OrderId}", orderId);
                return StatusCode(500, new
                {
                    success = false,
                    message = "Lỗi khi lấy lý do hoàn trả"
                });
            }
        }

        // API Lấy danh sách lý do hoàn trả (cho FE hiển thị dropdown)
        // GET: api/Refund/reasons
        [HttpGet("reasons")]
        public ActionResult<IEnumerable<string>> GetRefundReasons()
        {
            var reasons = new List<string>
            {
                "Hàng nhận được không đúng với ảnh",
                "Hàng bị hư hỏng – lỗi",
                "Hàng cũ, không phải hàng mới",
                "Giao sai địa chỉ",
                "Không còn nhu cầu",
                "Kích cỡ không phù hợp (quá to hoặc nhỏ)",
                "Nhầm mã màu sản phẩm"
            };

            return Ok(reasons);
        }
    }
}
