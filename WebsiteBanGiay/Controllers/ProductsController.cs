using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authorization;
using WebsiteBanGiay.Entities;
using WebsiteBanGiay.Models;
using WebsiteBanGiay.Models.Create;
using WebsiteBanGiay.Models.Product; 


namespace WebsiteBanGiay.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductsController : ControllerBase
    {
        private readonly QuanLyBanGiayContext _context;

        public ProductsController(QuanLyBanGiayContext context)
        {
            _context = context;
        }

        // Lấy danh sách tất cả sản phẩm
        [HttpGet]
        public async Task<ActionResult<IEnumerable<ProductList>>> GetProductLists()

        {
            return await _context.ProductLists
                .Include(p => p.Sizes) // <--- QUAN TRỌNG: Lấy kèm bảng Size
                // .Include(p => p.ProductImages) // Có thể bỏ comment dòng này nếu muốn lấy cả danh sách ảnh chi tiết
                .ToListAsync();
        }

        // Lọc sản phẩm theo loại (giày nam, giày nữ, dép)
        [HttpGet("by-kind/{productKind}")]
        public async Task<ActionResult<IEnumerable<ProductList>>> GetProductsByKind(string productKind)
        {
            var products = await _context.ProductLists
                .Where(p => p.ProductKind.ToLower() == productKind.ToLower())
                .ToListAsync();

            if (products == null || products.Count == 0)
                return NotFound(new { message = $"Không tìm thấy sản phẩm loại '{productKind}'" });

            return Ok(products);
        }

        // Tìm kiếm sản phẩm theo từ khóa (tìm trong cả tên và loại)
        [HttpGet("search")]
        public async Task<ActionResult<IEnumerable<ProductList>>> SearchProducts(
            [FromQuery] string? keyword)
        {
            // Nếu không có từ khóa, trả về tất cả sản phẩm
            if (string.IsNullOrWhiteSpace(keyword))
            {
                var allProducts = await _context.ProductLists
                    .Include(p => p.Sizes)
                    .ToListAsync();
                return Ok(allProducts);
            }

            var searchTerm = keyword.ToLower().Trim();

            // Tìm kiếm trong CẢ ProductName VÀ ProductKind
            var products = await _context.ProductLists
                .Where(p => p.ProductName.ToLower().Contains(searchTerm)
                         || p.ProductKind.ToLower().Contains(searchTerm))
                .Include(p => p.Sizes)
                .ToListAsync();

            if (products.Count == 0)
                return NotFound(new { message = $"Không tìm thấy sản phẩm với từ khóa '{keyword}'" });

            return Ok(products);
        }

        // lấy thông tin chi tiết của sản phẩm theo id
        [HttpGet("{id}")]
        public async Task<ActionResult<ProductList>> GetProductList(string id)
        {
            var productList = await _context.ProductLists
                .Include(p => p.Sizes)
                .Include(p => p.ProductImages.OrderBy(i => i.DisplayOrder))
                .FirstOrDefaultAsync(p => p.ProductId == id);

            if (productList == null)
            {
                return NotFound();
            }

            return productList;
        }

        // Cập nhật thông tin sản phẩm theo id
        [HttpPut("{id}")]
        public async Task<IActionResult> PutProductList(string id, [FromBody] UpdateProductRequestModel dto)
        {
            var product = await _context.ProductLists
                .Include(p => p.ProductImages)
                .Include(p => p.Sizes)
                .FirstOrDefaultAsync(p => p.ProductId == id);

            if (product == null)
                return NotFound(new { message = "Không tìm thấy sản phẩm" });

            if (dto.ImageUrls == null || dto.ImageUrls.Count == 0)
                return BadRequest(new { message = "Phải có ít nhất 1 ảnh sản phẩm" });

            // ✅ Update product info
            product.ProductName = dto.ProductName;
            product.Price = dto.Price;
            product.Sale = dto.Sale;
            product.Image = dto.ImageUrls.First();
            product.Detail = dto.Detail;
            product.ProductKind = dto.ProductKind;
            product.UpdatedAt = DateTime.Now;

            // ✅ Smart image update - Chỉ xử lý nếu có thay đổi
            var currentImageUrls = product.ProductImages
                .OrderBy(i => i.DisplayOrder)
                .Select(i => i.ImageUrl)
                .ToList();

            if (!currentImageUrls.SequenceEqual(dto.ImageUrls))
            {
                // Ảnh có thay đổi → Xóa cũ, thêm mới
                _context.ProductImage.RemoveRange(product.ProductImages);

                var newImages = dto.ImageUrls.Select((url, index) => new ProductImage
                {
                    ProductId = product.ProductId,
                    ImageUrl = url,
                    IsPrimary = index == 0,
                    DisplayOrder = index,
                    CreatedAt = DateTime.Now
                }).ToList();

                await _context.ProductImage.AddRangeAsync(newImages);
            }

            // ✅ Smart size update - Chỉ xử lý nếu có thay đổi
            if (dto.Sizes != null && dto.Sizes.Count > 0)
            {
                var currentSizes = product.Sizes
                    .OrderBy(s => s.Sizes)
                    .Select(s => new { s.Sizes, s.Inventory })
                    .ToList();

                var newSizes = dto.Sizes
                    .OrderBy(s => s.Sizes)
                    .Select(s => new { s.Sizes, s.Inventory })
                    .ToList();

                // So sánh sizes hiện tại với sizes mới
                bool sizesChanged = !currentSizes.SequenceEqual(newSizes);

                if (sizesChanged)
                {
                    // Sizes có thay đổi → Xóa cũ, thêm mới
                    _context.Sizes.RemoveRange(product.Sizes);

                    var newSizeEntities = dto.Sizes.Select(s => new Size
                    {
                        ProductId = product.ProductId,
                        Sizes = s.Sizes,
                        Inventory = s.Inventory,
                        QuantitySell = 0 // Reset số lượng đã bán cho sizes mới
                    }).ToList();

                    await _context.Sizes .AddRangeAsync(newSizeEntities);
                }
            }

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateException ex)
            {
                var innerMessage = ex.InnerException?.Message ?? ex.Message;
                return StatusCode(500, new { message = "Lỗi khi cập nhật sản phẩm", error = innerMessage });
            }

            return NoContent();
        }

        private bool ProductListExists(string id)
        {
            return _context.ProductLists.Any(e => e.ProductId == id);
        }
        // Xóa sản phẩm theo id
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteProductList(string id)
        {
            var productList = await _context.ProductLists.FindAsync(id);
            if (productList == null)
            {
                return NotFound();
            }

            _context.ProductLists.Remove(productList);
            await _context.SaveChangesAsync();

            return NoContent();
        }



        // api chuyển trạng thái sản phẩm yêu thích
        [Authorize] 
[HttpPost("toggle")]
// Thêm [FromQuery] để nhận tham số từ URL
public async Task<IActionResult> ToggleFavoriteProduct([FromQuery] int userId, [FromQuery] string productId)
{
    // Tốt nhất là lấy userId từ User.Identity thay vì tham số truyền vào,
    // nhưng nếu giữ nguyên logic hiện tại thì phải Validate:
    // if (userId != currentUserId) return Forbid();

    var favoriteProduct = await _context.FavoriteProducts
        .FirstOrDefaultAsync(fp => fp.UserId == userId && fp.ProductId == productId);

    if (favoriteProduct != null)
    {
        // Logic Xóa
        _context.FavoriteProducts.Remove(favoriteProduct);
        await _context.SaveChangesAsync();
        // Trả về thông báo đã xóa
        return Ok(new { message = "Removed", productId = productId });
    }
    else
    {
        // Logic Thêm
        favoriteProduct = new FavoriteProduct
        {
            UserId = userId,
            ProductId = productId,
            CreatedAt = DateTime.Now // Nhớ gán thời gian tạo
        };
        _context.FavoriteProducts.Add(favoriteProduct);
        await _context.SaveChangesAsync();
        // Trả về object đã tạo
        return Ok(new { message = "Added", data = favoriteProduct });
    }
}


        // Lấy danh sách sản phẩm yêu thích của người dùng
        [HttpGet("favorites/{userId}")]
        public async Task<ActionResult<IEnumerable<ProductList>>> GetFavoriteProducts(int userId)
        {
            var favoriteProducts = await _context.FavoriteProducts
                .Where(fp => fp.UserId == userId)
                .Select(fp => fp.Product)
                .ToListAsync();
            return favoriteProducts;
        }


        // API upload ảnh sản phẩm (tối đa 4 ảnh)
        [HttpPost("upload-images")]
        public async Task<IActionResult> UploadProductImages([FromForm] IFormFileCollection files)
        {
            if (files == null || files.Count == 0)
                return BadRequest(new { message = "Chưa chọn ảnh" });

            if (files.Count > 4)
                return BadRequest(new { message = "Tối đa 4 ảnh cho mỗi sản phẩm" });

            var allowedExtensions = new[] { ".jpg", ".jpeg", ".png", ".gif", ".webp" };
            var maxFileSize = 5 * 1024 * 1024; // 5MB
            var uploadedUrls = new List<string>();

            foreach (var file in files)
            {
                // Validate file size
                if (file.Length > maxFileSize)
                    return BadRequest(new { message = $"File {file.FileName} vượt quá 5MB" });

                // Validate file extension
                var ext = Path.GetExtension(file.FileName).ToLowerInvariant();
                if (!allowedExtensions.Contains(ext))
                    return BadRequest(new { message = $"File {file.FileName} không hợp lệ. Chỉ chấp nhận: jpg, jpeg, png, gif, webp" });

                // Validate content type
                if (!file.ContentType.StartsWith("image/"))
                    return BadRequest(new { message = $"File {file.FileName} không phải là ảnh" });

                // Tạo tên file unique
                var fileName = $"{Guid.NewGuid():N}{ext}";
                var today = DateTime.Now;
                var folder = Path.Combine("wwwroot", "uploads", "products", today.ToString("yyyy"), today.ToString("MM"));
                Directory.CreateDirectory(folder);

                var filePath = Path.Combine(folder, fileName);

                // Lưu file
                using (var stream = new FileStream(filePath, FileMode.Create))
                {
                    await file.CopyToAsync(stream);
                }

                // Tạo relative URL (để lưu vào DB)
                var relativeUrl = $"/uploads/products/{today:yyyy}/{today:MM}/{fileName}";
                uploadedUrls.Add(relativeUrl);
            }

            return Ok(new {
                message = "Upload thành công",
                imageUrls = uploadedUrls
            });
        }

        // Admin thêm sản phẩm mới
        [HttpPost("createProduct")]
        public async Task<ActionResult<ProductList>> PostProductList([FromBody] CreateProductRequestModel dto)
        {
            if (ProductListExists(dto.ProductId))
                return Conflict(new { message = "Mã sản phẩm đã tồn tại" });

            if (dto.ImageUrls == null || dto.ImageUrls.Count == 0)
                return BadRequest(new { message = "Phải có ít nhất 1 ảnh sản phẩm" });

            if (dto.ImageUrls.Count > 4)
                return BadRequest(new { message = "Tối đa 4 ảnh cho mỗi sản phẩm" });

            if (dto.Sizes == null || dto.Sizes.Count == 0)
                return BadRequest(new { message = "Phải có ít nhất 1 size" });

            var now = DateTime.Now;

            var product = new ProductList
            {
                ProductId = dto.ProductId,
                ProductName = dto.ProductName,
                Price = dto.Price,
                Sale = dto.Sale,
                Image = dto.ImageUrls.First(), // Ảnh đầu tiên làm ảnh chính (backward compatible)
                Detail = dto.Detail,
                QuantitySell = 0,
                ProductKind = dto.ProductKind,
                CreatedAt = now,
                UpdatedAt = now,
                ProductImages = dto.ImageUrls.Select((url, index) => new ProductImage
                {
                    ImageUrl = url,
                    IsPrimary = index == 0, // Ảnh đầu là primary
                    DisplayOrder = index,
                    CreatedAt = now
                }).ToList(),
                Sizes = dto.Sizes.Select(s => new Size
                {
                    ProductId = dto.ProductId,
                    Sizes = s.Sizes,
                    Inventory = s.Inventory,
                    QuantitySell = 0 // Mặc định chưa bán
                }).ToList()
            };

            _context.ProductLists.Add(product);

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateException ex)
            {
                return StatusCode(500, new { message = "Lỗi khi lưu sản phẩm", error = ex.Message });
            }

            return CreatedAtAction("GetProductList", new { id = product.ProductId }, product);
        }
    
    
        
    }
}
