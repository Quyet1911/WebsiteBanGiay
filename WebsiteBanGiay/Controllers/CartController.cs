using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;
using Microsoft.EntityFrameworkCore;
using WebsiteBanGiay.Entities;
using WebsiteBanGiay.Models;
using WebsiteBanGiay.Models.Voucher;
using WebsiteBanGiay.Services;

namespace WebsiteBanGiay.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CartController : ControllerBase
    {
        private readonly QuanLyBanGiayContext _context;
        private readonly ILogger<CartController> _logger;
        private readonly ICheckoutService _checkoutService;

        public CartController(QuanLyBanGiayContext context, ILogger<CartController> logger, ICheckoutService checkoutService)
        {
            _context = context;
            _logger = logger;
            _checkoutService = checkoutService;
        }

        // Thêm sản phẩm vào giỏ hàng
        [HttpPost("addCart")]
        public async Task<ActionResult<AddToCartResponseModel>> AddToCart([FromBody] AddToCartRequestModel req, CancellationToken ct = default)
        {
            // 1. Kiểm tra dữ liệu đầu vào
            if (req.SoLuong <= 0)
            {
                return BadRequest(new AddToCartResponseModel
                {
                    Success = false,
                    Message = "Số lượng sản phẩm không hợp lệ.",
                    CustomerId = req.CustomerId
                });
            }

            // 2. Kiểm tra sản phẩm đã có trong giỏ của khách hàng chưa
            var existingItem = await _context.Carts.FirstOrDefaultAsync(
                c => c.CustomerId == req.CustomerId
                  && c.ProductId == req.ProductId
                  && c.Size == req.Size,
                ct);

            if (existingItem != null)
            {

                // LOGIC MỚI: Cộng dồn số lượng thay vì báo lỗi
                existingItem.SoLuong += req.SoLuong;
        
                // Cập nhật lại giá nếu cần (tuỳ logic của bạn)
                // existingItem.Price = req.Price; 
        
                await _context.SaveChangesAsync(ct); // Lưu thay đổi

                var totalItems = await _context.Carts
                    .Where(c => c.CustomerId == req.CustomerId)
                    .SumAsync(c => c.SoLuong, ct);

                return Ok(new AddToCartResponseModel
                {
                    Success = true,
                    Message = "Cập nhật giỏ hàng thành công.",
                    TotalItems = totalItems,
                    CustomerId = req.CustomerId
                });
            }

            // 3. Thêm sản phẩm mới vào giỏ hàng
            var cartItem = new Cart
            {
                CustomerId = req.CustomerId,
                TenKhachHang = req.TenKhachHang,
                ProductId = req.ProductId,
                TenSanPham = req.TenSanPham,
                AnhSanPham = req.AnhSanPham,
                Size = req.Size,
                SoLuong = req.SoLuong,
                Price = req.Price
            };

            await _context.Carts.AddAsync(cartItem, ct);
            await _context.SaveChangesAsync(ct);

            // 4. Tính tổng số sản phẩm của khách hàng trong giỏ
            var totalItemsAfterAdd = await _context.Carts
                .Where(c => c.CustomerId == req.CustomerId)
                .SumAsync(c => c.SoLuong, ct);

            return Ok(new AddToCartResponseModel
            {
                Success = true,
                Message = "Thêm sản phẩm vào giỏ hàng thành công.",
                TotalItems = totalItemsAfterAdd,
                CustomerId = req.CustomerId
            });
        }


        // Lấy tất cả sản phẩm trong giỏ hàng của từng khách hàng
        [HttpGet("{customerId}")]
        public async Task<ActionResult<IEnumerable<CartItemModel>>> GetCartByCustomer(int customerId)
        {
            var cartItems = await _context.Carts
                .Where(c => c.CustomerId == customerId)
                .Select(c => new CartItemModel
                {
                    Stt = c.Stt,  // ID của item trong giỏ (dùng cho checkout)
                    ProductId = c.ProductId,
                    TenSanPham = c.TenSanPham,
                    AnhSanPham = c.AnhSanPham,
                    Size = c.Size,
                    SoLuong = c.SoLuong,
                    Price = c.Price
                })
                .ToListAsync();

            // Trả về mảng rỗng nếu giỏ hàng trống
            return Ok(cartItems);
        }


        // Xóa nhiều sản phẩm khỏi giỏ hàng
        [HttpDelete("deleteItems")]
        public async Task<IActionResult> DeleteCartItems([FromBody] DeleteCartItemsModel req, CancellationToken ct = default)
        {
            if (req.Items == null || req.Items.Count == 0)
            {
                return BadRequest(new { message = "Danh sách sản phẩm trống." });
            }

            // 1. Lấy toàn bộ giỏ hàng của user này lên trước (để tránh query DB nhiều lần trong vòng lặp)
            var userCart = await _context.Carts
                .Where(c => c.CustomerId == req.customerId)
                .ToListAsync(ct);

            var itemsToDelete = new List<Cart>();

            // 2. Lọc các item cần xóa khớp cả ProductId VÀ Size
            foreach (var reqItem in req.Items)
    {
        // So sánh chuỗi an toàn hơn
        var match = userCart.FirstOrDefault(c => 
            c.ProductId == reqItem.ProductId && 
            (c.Size ?? "").Trim().ToLower() == (reqItem.Size ?? "").Trim().ToLower()); 

        if (match != null)
        {
            itemsToDelete.Add(match);
        }
    }

            if (itemsToDelete.Count == 0)
            {
                return NotFound(new { message = "Không tìm thấy sản phẩm trong giỏ." });
            }
        
            _context.Carts.RemoveRange(itemsToDelete);
            await _context.SaveChangesAsync(ct);
        
            return Ok(new { Message = "Xóa sản phẩm khỏi giỏ hàng thành công." });
}


        // Update thông tin sản phẩm trong giỏ hàng (số lượng, size)
        [HttpPatch("updateItem")]
        public async Task<IActionResult> UpdateCartItem([FromBody] UpdateCartItemModel req, CancellationToken ct = default)
        {
            var cart = await _context.Carts.FirstOrDefaultAsync(c =>
            c.CustomerId == req.CustomerId &&
            c.ProductId == req.ProductId &&
            (string.IsNullOrEmpty(req.Size) || c.Size == req.Size), ct);

            if (cart == null)
            {
                return NotFound(new { message = "Sản phẩm không tồn tại trong giỏ hàng." });
            }

            // Chuẩn hoá đầu vào
            var targetSize = string.IsNullOrWhiteSpace(req.NewSize) ? cart.Size : req.NewSize.Trim();
            bool sizeChanged = !string.Equals(targetSize, cart.Size, StringComparison.OrdinalIgnoreCase);

            // NewQuantity hợp lệ khi > 0 và khác số lượng hiện có
            bool hasNewQty = req.NewQuantity.HasValue && req.NewQuantity.Value > 0;
            bool quantityChanged = hasNewQty && req.NewQuantity!.Value != cart.SoLuong;

            // Nếu không có thay đổi size và cũng không thay đổi số lượng -> giữ nguyên
            if (!sizeChanged && !quantityChanged)
                return Ok(new { updated = false });

            if (sizeChanged)
            {
                // Kiểm tra đã có item với size đích chưa
                var existed = await _context.Carts.FirstOrDefaultAsync(c =>
                    c.CustomerId == req.CustomerId &&
                    c.ProductId == req.ProductId &&
                    c.Size == targetSize, ct);

                if (existed != null)
                {
                    // Hợp nhất: nếu có NewQuantity -> gán theo NewQuantity, nếu không -> giữ nguyên số lượng cũ của existed
                    if (hasNewQty)
                        existed.SoLuong = req.NewQuantity!.Value;

                    // Xoá item cũ vì đã chuyển/mẹrg sang existed
                    _context.Carts.Remove(cart);
                }
                else
                {
                    // Chưa có item size đích -> đổi size ngay trên bản ghi hiện tại
                    cart.Size = targetSize;
                    if (hasNewQty)
                        cart.SoLuong = req.NewQuantity!.Value;
                }
            }
            else
            {
                // Không đổi size, chỉ cập nhật số lượng nếu có thay đổi
                if (quantityChanged)
                    cart.SoLuong = req.NewQuantity!.Value;
            }

            await _context.SaveChangesAsync(ct);
            return Ok(new { updated = true });
        }


        // Thanh toán cho nhiều sản phẩm trong giỏ hàng + tạo thành một đơn mới trong OrderList
        [HttpPost("checkout")]
        public async Task<IActionResult> Checkout([FromBody] CheckoutRequestModel req, CancellationToken ct)
        {
            var result = await _checkoutService.CheckoutAsync(req, ct);
            if (!result.Success)
            {
                return Ok(result);
            }
            return Ok(result);
        }

    }
}
