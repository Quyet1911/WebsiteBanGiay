using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WebsiteBanGiay.Entities;
using WebsiteBanGiay.Models.FlashSale;
using WebsiteBanGiay.Repositories;

namespace WebsiteBanGiay.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class FlashSaleController : ControllerBase
    {
        private readonly IFlashSaleRepository _flashSaleRepo;
        private readonly QuanLyBanGiayContext _context;
        private readonly ILogger<FlashSaleController> _logger;

        public FlashSaleController(IFlashSaleRepository flashSaleRepo, QuanLyBanGiayContext context, ILogger<FlashSaleController> logger)
        {
            _flashSaleRepo = flashSaleRepo;
            _context = context;
            _logger = logger;
        }

        // API PUBLIC - Lấy danh sách FlashSale đang hoạt động cho trang chủ
        [HttpGet]
        public async Task<ActionResult<List<FlashSaleResponseModel>>> GetActiveFlashSales()
        {
            var flashSales = await _flashSaleRepo.GetActiveFlashSalesAsync();
            var now = DateTime.UtcNow;

            var response = flashSales.Select(fs => new FlashSaleResponseModel
            {
                Id = fs.Id,
                ProductId = fs.ProductId,
                ProductName = fs.Product?.ProductName ?? "",
                ProductImage = fs.Product?.Image ?? "",
                OriginalPrice = fs.Product?.Price ?? 0,
                FlashSalePrice = fs.FlashSalePrice,
                DiscountPercent = fs.Product != null && fs.Product.Price > 0
                    ? Math.Round((fs.Product.Price - fs.FlashSalePrice) / fs.Product.Price * 100, 2)
                    : 0,
                StartTime = fs.StartTime,
                EndTime = fs.EndTime,
                TimeRemaining = fs.EndTime > now ? fs.EndTime - now : TimeSpan.Zero,
                IsActive = fs.EndTime > now
            }).ToList();

            return Ok(new { success = true, data = response });
        }

        // API ADMIN - Lấy tất cả FlashSale (kể cả đã hết hạn)
        [HttpGet("admin/all")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<List<FlashSaleResponseModel>>> GetAllFlashSales()
        {
            var flashSales = await _flashSaleRepo.GetAllFlashSalesAsync();
            var now = DateTime.UtcNow;

            var response = flashSales.Select(fs => new FlashSaleResponseModel
            {
                Id = fs.Id,
                ProductId = fs.ProductId,
                ProductName = fs.Product?.ProductName ?? "",
                ProductImage = fs.Product?.Image ?? "",
                OriginalPrice = fs.Product?.Price ?? 0,
                FlashSalePrice = fs.FlashSalePrice,
                DiscountPercent = fs.Product != null && fs.Product.Price > 0
                    ? Math.Round((fs.Product.Price - fs.FlashSalePrice) / fs.Product.Price * 100, 2)
                    : 0,
                StartTime = fs.StartTime,
                EndTime = fs.EndTime,
                TimeRemaining = fs.EndTime > now ? fs.EndTime - now : TimeSpan.Zero,
                IsActive = fs.EndTime > now
            }).ToList();

            return Ok(new { success = true, data = response });
        }

        // API ADMIN - Thêm sản phẩm vào FlashSale (thời hạn 10 giờ)
        [HttpPost("admin/add")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> AddFlashSale([FromBody] AddFlashSaleRequestModel req)
        {
            if (string.IsNullOrWhiteSpace(req.ProductId))
                return BadRequest(new { success = false, message = "ProductId không được để trống." });

            if (req.FlashSalePrice <= 0)
                return BadRequest(new { success = false, message = "Giá FlashSale phải lớn hơn 0." });

            // Kiểm tra sản phẩm có tồn tại không
            var product = await _context.ProductLists.FindAsync(req.ProductId);
            if (product == null)
                return NotFound(new { success = false, message = "Sản phẩm không tồn tại." });

            // Kiểm tra giá FlashSale có hợp lý không
            if (req.FlashSalePrice >= product.Price)
                return BadRequest(new { success = false, message = "Giá FlashSale phải nhỏ hơn giá gốc." });

            // Kiểm tra sản phẩm đã có trong FlashSale chưa
            var existingFlashSale = await _flashSaleRepo.GetByProductIdAsync(req.ProductId);
            if (existingFlashSale != null)
                return Conflict(new { success = false, message = "Sản phẩm này đã có trong FlashSale." });

            // Tạo FlashSale mới với thời hạn 10 giờ
            var now = DateTime.UtcNow;
            var flashSale = new FlashSale
            {
                ProductId = req.ProductId,
                FlashSalePrice = req.FlashSalePrice,
                StartTime = now,
                EndTime = now.AddHours(10), // Thời hạn 10 giờ
                CreatedAt = now
            };

            var created = await _flashSaleRepo.AddAsync(flashSale);

            _logger.LogInformation($"FlashSale added for product {req.ProductId}, expires at {flashSale.EndTime}");

            return Ok(new
            {
                success = true,
                message = "Thêm sản phẩm vào FlashSale thành công.",
                data = new
                {
                    id = created.Id,
                    productId = created.ProductId,
                    flashSalePrice = created.FlashSalePrice,
                    startTime = created.StartTime,
                    endTime = created.EndTime
                }
            });
        }

        // API ADMIN - Xóa sản phẩm khỏi FlashSale
        [HttpDelete("admin/{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> DeleteFlashSale(int id)
        {
            var deleted = await _flashSaleRepo.DeleteAsync(id);
            if (!deleted)
                return NotFound(new { success = false, message = "FlashSale không tồn tại." });

            _logger.LogInformation($"FlashSale {id} deleted by admin");
            return Ok(new { success = true, message = "Xóa FlashSale thành công." });
        }

        // API ADMIN - Xóa thủ công các FlashSale đã hết hạn
        [HttpDelete("admin/cleanup")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> CleanupExpiredFlashSales()
        {
            var deletedCount = await _flashSaleRepo.DeleteExpiredFlashSalesAsync();
            _logger.LogInformation($"Cleanup: {deletedCount} expired FlashSales deleted");

            return Ok(new
            {
                success = true,
                message = $"Đã xóa {deletedCount} FlashSale hết hạn.",
                deletedCount
            });
        }
    }
}
