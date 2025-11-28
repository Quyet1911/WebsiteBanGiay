using System.Security.Claims;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;
using Microsoft.EntityFrameworkCore;
using WebsiteBanGiay.Entities;
using WebsiteBanGiay.Models.Create;
using WebsiteBanGiay.Models.Voucher;

namespace WebsiteBanGiay.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class VoucherController : ControllerBase
    {
        private readonly QuanLyBanGiayContext _context;
        public VoucherController(QuanLyBanGiayContext context)
        {
            _context = context;
        }

        // Lưu voucher để sử dụng
        [HttpPost("saveVoucher")]
        public async Task<ActionResult<SaveVoucherResponseModel>> SaveVoucher([FromBody] SaveVoucherRequestModel req, CancellationToken ct = default)
        {
            if (req.CustomerId <= 0 || string.IsNullOrWhiteSpace(req.VoucherId))
            {
                return BadRequest(new SaveVoucherResponseModel
                {
                    Success = false,
                    Message = "Thiếu dữ liệu.",
                    CustomerId = req.CustomerId,
                    VoucherId = req.VoucherId ?? ""
                });
            }

            var voucherId = req.VoucherId.Trim();

            // Lấy voucher (có Quantity)
            var voucher = await _context.Set<VoucherList>()
                .FirstOrDefaultAsync(v => v.VoucherId == voucherId, ct);

            if (voucher == null)
            {
                return NotFound(new SaveVoucherResponseModel
                {
                    Success = false,
                    Message = "Voucher không tồn tại.",
                    CustomerId = req.CustomerId,
                    VoucherId = voucherId
                });
            }

            // Check số lượng
            if (voucher.SoLuong <= 0)
            {
                return BadRequest(new SaveVoucherResponseModel
                {
                    Success = false,
                    Message = "Voucher đã hết lượt sử dụng.",
                    CustomerId = req.CustomerId,
                    VoucherId = voucherId
                });
            }

            _context.Set<VoucherUser>().Add(new VoucherUser
            {
                CustomerId = req.CustomerId,
                VoucherId = voucherId,
                Status = 1
            });

            // Giảm số lượng voucher đi 1
            voucher.SoLuong -= 1;

            try
            {
                await _context.SaveChangesAsync(ct);
                return StatusCode(StatusCodes.Status201Created, new SaveVoucherResponseModel
                {
                    Success = true,
                    Message = "Lưu voucher thành công.",
                    CustomerId = req.CustomerId,
                    VoucherId = voucherId
                });
            }
            catch (DbUpdateException ex) when (IsUniqueViolation(ex))
            {
                // Nếu user đã lưu trước đó → rollback giảm số lượng
                _context.Entry(voucher).Reload(); // nạp lại giá trị Quantity từ DB
                return Ok(new SaveVoucherResponseModel
                {
                    Success = true,
                    Message = "Bạn đã lưu voucher này trước đó.",
                    CustomerId = req.CustomerId,
                    VoucherId = voucherId
                });
            }
            catch (DbUpdateException ex) when (IsForeignKeyViolation(ex))
            {
                return NotFound(new SaveVoucherResponseModel
                {
                    Success = false,
                    Message = "Voucher hoặc tài khoản không tồn tại.",
                    CustomerId = req.CustomerId,
                    VoucherId = voucherId
                });
            }
        }

        private static bool IsUniqueViolation(DbUpdateException ex)
        {
            if (ex.InnerException is SqlException sqlEx)
                return sqlEx.Number is 2601 or 2627;
            return false;
        }

        private static bool IsForeignKeyViolation(DbUpdateException ex)
        {
            if (ex.InnerException is SqlException sqlEx)
                return sqlEx.Number == 547;
            return false;
        }


        // Lấy danh sách tất cả các voucher ở admin
        [HttpGet("admin/vouchers")]
        public async Task<ActionResult<PagedResult<StatisticAdminVoucherModel>>> GetAllForAdmin([FromQuery] VoucherQueryModel q, CancellationToken ct = default)
        {
            q ??= new VoucherQueryModel();
            if (q.PageSize <= 0 || q.PageSize > 200) q.PageSize = 20;
            if (q.Page <= 0) q.Page = 1;

            var vouchers = _context.Set<VoucherList>().AsNoTracking();

            // Lọc
            if (!string.IsNullOrWhiteSpace(q.Search))
            {
                var kw = q.Search.Trim();
                vouchers = vouchers.Where(v =>
                    v.VoucherId.Contains(kw) ||
                    v.DescriptionVoucher.Contains(kw));
            }

            if (!string.IsNullOrWhiteSpace(q.TypeVoucher))
            {
                var t = q.TypeVoucher.Trim().ToLower();
                vouchers = vouchers.Where(v => v.TypeVoucher.ToLower() == t); // "percent"|"amount"
            }

            if (q.IsActive.HasValue)
                vouchers = vouchers.Where(v => v.IsActive == q.IsActive.Value);

            // (Tùy chọn) Lọc theo khoảng thời gian hiệu lực nếu Anh còn cần
            if (q.FromDate.HasValue) vouchers = vouchers.Where(v => v.EndDate >= q.FromDate.Value);
            if (q.ToDate.HasValue) vouchers = vouchers.Where(v => v.StartDate <= q.ToDate.Value);

            // Đếm số lần dùng
            var usedQuery = _context.Set<OrderVoucher>()
                .AsNoTracking()
                .GroupBy(x => x.VoucherId)
                .Select(g => new { VoucherId = g.Key, Used = (int?)g.Count() });

            var query =
                from v in vouchers
                join u in usedQuery on v.VoucherId equals u.VoucherId into gj
                from u in gj.DefaultIfEmpty()
                select new StatisticAdminVoucherModel
                {
                    VoucherId = v.VoucherId,
                    TypeVoucher = v.TypeVoucher,
                    ValueVoucher = v.ValueVoucher,
                    DescriptionVoucher = v.DescriptionVoucher,
                    StartDate = v.StartDate,
                    EndDate = v.EndDate,
                    IsActive = v.IsActive,

                    // SoLuong trong entity của Anh là "số lượng còn lại"
                    SoLuong = v.SoLuong,
                    Used = u.Used ?? 0
                };

            // Sắp xếp
            query = (q.Sort?.ToLowerInvariant(), q.Desc) switch
            {
                ("startdate", true) => query.OrderByDescending(x => x.StartDate),
                ("startdate", false) => query.OrderBy(x => x.StartDate),

                ("enddate", true) => query.OrderByDescending(x => x.EndDate),
                ("enddate", false) => query.OrderBy(x => x.EndDate),

                ("soluong", true) => query.OrderByDescending(x => x.SoLuong),
                ("soluong", false) => query.OrderBy(x => x.SoLuong),

                ("used", true) => query.OrderByDescending(x => x.Used),
                ("used", false) => query.OrderBy(x => x.Used),

                ("voucherid", true) => query.OrderByDescending(x => x.VoucherId),
                ("voucherid", false) => query.OrderBy(x => x.VoucherId),

                _ => query.OrderByDescending(x => x.StartDate)
            };

            // Phân trang
            var total = await query.CountAsync(ct);
            var items = await query
                .Skip((q.Page - 1) * q.PageSize)
                .Take(q.PageSize)
                .ToListAsync(ct);

            return Ok(new PagedResult<StatisticAdminVoucherModel>
            {
                Page = q.Page,
                PageSize = q.PageSize,
                TotalItems = total,
                Items = items
            });
        }


        // Lấy danh sách tất cả các voucher ở user
        [HttpGet("user/vouchers")]
        public async Task<ActionResult<PagedResult<UserAvailableVoucherModel>>> GetAvailableVouchers(
            [FromQuery] string? search,              // tìm theo VoucherId/DescriptionVoucher
            [FromQuery] string? typeVoucher,         // "percent" | "amount"
            [FromQuery] DateTime? fromDate,          // lọc overlap: v.EndDate >= fromDate
            [FromQuery] DateTime? toDate,            // lọc overlap: v.StartDate <= toDate
            [FromQuery] string? sort = "enddate",    // enddate|startdate|soluong|voucherid
            [FromQuery] bool desc = false,           // mặc định ưu tiên gần hết hạn -> asc
            [FromQuery] int page = 1,
            [FromQuery] int pageSize = 20,
            CancellationToken ct = default)
        {
            if (page <= 0) page = 1;
            if (pageSize <= 0 || pageSize > 200) pageSize = 20;

            var now = DateTime.UtcNow; // nếu dữ liệu lưu local time, đổi sang DateTime.Now

            var q = _context.Set<VoucherList>()
                .AsNoTracking()
                .Where(v =>
                    v.IsActive &&
                    v.SoLuong >= 1 &&
                    v.StartDate <= now &&
                    v.EndDate >= now
                );

            if (!string.IsNullOrWhiteSpace(search))
            {
                var kw = search.Trim();
                q = q.Where(v => v.VoucherId.Contains(kw) || v.DescriptionVoucher.Contains(kw));
            }

            if (!string.IsNullOrWhiteSpace(typeVoucher))
            {
                var t = typeVoucher.Trim().ToLower();
                q = q.Where(v => v.TypeVoucher.ToLower() == t); // "percent" | "amount"
            }

            // Lọc khoảng hiệu lực (overlap)
            if (fromDate.HasValue) q = q.Where(v => v.EndDate >= fromDate.Value);
            if (toDate.HasValue) q = q.Where(v => v.StartDate <= toDate.Value);

            // Sắp xếp
            IOrderedQueryable<VoucherList> ordered = (sort?.ToLowerInvariant(), desc) switch
            {
                ("startdate", true) => q.OrderByDescending(x => x.StartDate),
                ("startdate", false) => q.OrderBy(x => x.StartDate),

                ("enddate", true) => q.OrderByDescending(x => x.EndDate),
                ("enddate", false) => q.OrderBy(x => x.EndDate),

                ("soluong", true) => q.OrderByDescending(x => x.SoLuong),
                ("soluong", false) => q.OrderBy(x => x.SoLuong),

                ("voucherid", true) => q.OrderByDescending(x => x.VoucherId),
                ("voucherid", false) => q.OrderBy(x => x.VoucherId),

                _ => q.OrderBy(x => x.EndDate) // mặc định ưu tiên sắp hết hạn
            };

            var total = await ordered.CountAsync(ct);
            var items = await ordered
                .Skip((page - 1) * pageSize)
                .Take(pageSize)
                .Select(v => new UserAvailableVoucherModel
                {
                    VoucherId = v.VoucherId,
                    TypeVoucher = v.TypeVoucher,
                    ValueVoucher = v.ValueVoucher,
                    DescriptionVoucher = v.DescriptionVoucher,
                    StartDate = v.StartDate,
                    EndDate = v.EndDate,
                    SoLuong = v.SoLuong
                })
                .ToListAsync(ct);

            return Ok(new PagedResult<UserAvailableVoucherModel>
            {
                Page = page,
                PageSize = pageSize,
                TotalItems = total,
                Items = items
            });
        }



        // Voucher đã lưu của từng user
        [HttpGet]
        public async Task<ActionResult<IEnumerable<VoucherUserModel>>> GetAllVoucherAsync(CancellationToken ct = default)
        {
            var customerId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if(string.IsNullOrEmpty(customerId))
            {
                return Unauthorized("Không tìm thấy thông tin người dùng.");
            }

            var query = _context.Set<VoucherUser>()
            .AsNoTracking()
            .Where(x => x.CustomerId == int.Parse(customerId) && x.Status == 1);

            var items = await query
                .Select(x => new VoucherUserModel
                {
                    VoucherId = x.VoucherId,
                    Status = x.Status,
                    TypeVoucher = x.Voucher.TypeVoucher,
                    ValueVoucher = x.Voucher.ValueVoucher,
                    DescriptionVoucher = x.Voucher.DescriptionVoucher,
                    StartDate = x.Voucher.StartDate,
                    EndDate = x.Voucher.EndDate,
                    IsActive = x.Voucher.IsActive,
                    SoLuong = x.Voucher.SoLuong
                })
                .ToListAsync(ct);

            return Ok(items);
        }


        // Hủy voucher đã lưu
        [HttpDelete("removeVoucher")]
        public async Task<ActionResult> RemoveVoucher([FromBody] RemoveVoucherRequestModel req, CancellationToken ct = default)
        {
            var customerId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (string.IsNullOrEmpty(customerId))
                return Unauthorized("Không tìm thấy thông tin người dùng.");

            var voucherUser = await _context.Set<VoucherUser>()
                .FirstOrDefaultAsync(vu =>
                    vu.CustomerId == int.Parse(customerId) &&
                    vu.VoucherId == req.VoucherId, ct);

            if (voucherUser == null)
                return NotFound(new { message = "Không tìm thấy voucher đã lưu" });

            _context.Set<VoucherUser>().Remove(voucherUser);

            // Hoàn lại số lượng cho voucher
            var voucher = await _context.VoucherLists.FindAsync(req.VoucherId);
            if (voucher != null)
                voucher.SoLuong += 1;

            await _context.SaveChangesAsync(ct);
            return Ok(new { message = "Xóa voucher thành công" });
        }



        // Admin thêm mới voucher
        [HttpPost("admin/createVoucher")]
        public async Task<ActionResult<VoucherList>> CreateVoucher([FromBody] CreateVoucherRequestModel dto)
        {
            // Validate input
            if (string.IsNullOrWhiteSpace(dto.VoucherId))
                return BadRequest(new { message = "Mã voucher không được để trống" });

            if (await _context.VoucherLists.AnyAsync(v => v.VoucherId == dto.VoucherId))
                return Conflict(new { message = "Mã voucher đã tồn tại" });

            if (!dto.TypeVoucher.Equals("percent", StringComparison.OrdinalIgnoreCase) &&
                !dto.TypeVoucher.Equals("amount", StringComparison.OrdinalIgnoreCase))
                return BadRequest(new { message = "Loại voucher phải là 'percent' hoặc 'amount'" });

            if (dto.TypeVoucher.Equals("percent", StringComparison.OrdinalIgnoreCase))
            {
                if (dto.ValueVoucher <= 0 || dto.ValueVoucher > 100)
                    return BadRequest(new { message = "Giá trị phần trăm phải từ 0-100" });
            }
            else
            {
                if (dto.ValueVoucher <= 0)
                    return BadRequest(new { message = "Giá trị giảm giá phải lớn hơn 0" });
            }

            if (dto.SoLuong <= 0)
                return BadRequest(new { message = "Số lượng phải lớn hơn 0" });

            if (dto.EndDate <= dto.StartDate)
                return BadRequest(new { message = "Ngày kết thúc phải sau ngày bắt đầu" });

            var voucher = new VoucherList
            {
                VoucherId = dto.VoucherId,
                TypeVoucher = dto.TypeVoucher.ToLower(),
                ValueVoucher = dto.ValueVoucher,
                DescriptionVoucher = dto.DescriptionVoucher,
                SoLuong = dto.SoLuong,
                StartDate = dto.StartDate,
                EndDate = dto.EndDate,
                IsActive = dto.IsActive
            };

            _context.VoucherLists.Add(voucher);

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateException ex)
            {
                return StatusCode(500, new { message = "Lỗi khi lưu voucher", error = ex.Message });
            }

            return CreatedAtAction(nameof(GetVoucher), new { id = voucher.VoucherId }, voucher);
        }


        // Lấy thông tin voucher theo id
        [HttpGet("{id}")]
        public async Task<ActionResult<VoucherList>> GetVoucher(string id)
        {
            var voucher = await _context.VoucherLists.FindAsync(id);
            if (voucher == null)
                return NotFound();
            return voucher;
        }


        // Admin bật tắt voucher
        [HttpPatch("{id}/toggle")]
        public async Task<ActionResult> ToggleVoucherStatus(string id)
        {
            var voucher = await _context.VoucherLists.FindAsync(id);
            if (voucher == null)
                return NotFound(new { message = "Không tìm thấy voucher" });

            voucher.IsActive = !voucher.IsActive;
            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = $"Voucher đã {(voucher.IsActive ? "kích hoạt" : "vô hiệu hóa")}",
                isActive = voucher.IsActive
            });
        }



        // Admin xóa voucher
        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteVoucher(string id)
        {
            var voucher = await _context.VoucherLists.FindAsync(id);
            if (voucher == null)
                return NotFound(new { message = "Không tìm thấy voucher" });

            // Kiểm tra đã được dùng chưa
            var isUsed = await _context.Set<OrderVoucher>()
                .AnyAsync(ov => ov.VoucherId == id);

            if (isUsed)
                return BadRequest(new { message = "Không thể xóa voucher đã được sử dụng" });

            _context.VoucherLists.Remove(voucher);
            await _context.SaveChangesAsync();

            return NoContent();
        }


        // Admin sửa thông tin voucher
        [HttpPut("{id}")]
        public async Task<ActionResult> UpdateVoucher(string id, [FromBody] UpdateVoucherRequestModel dto)
        {
            var voucher = await _context.VoucherLists.FindAsync(id);
            if (voucher == null)
                return NotFound(new { message = "Không tìm thấy voucher" });

            voucher.TypeVoucher = dto.TypeVoucher.ToLower();
            voucher.ValueVoucher = dto.ValueVoucher;
            voucher.DescriptionVoucher = dto.DescriptionVoucher;
            voucher.SoLuong = dto.SoLuong;
            voucher.StartDate = dto.StartDate;
            voucher.EndDate = dto.EndDate;
            voucher.IsActive = dto.IsActive;

            await _context.SaveChangesAsync();
            return NoContent();
        }

    }
}
