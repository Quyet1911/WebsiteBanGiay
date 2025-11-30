using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WebsiteBanGiay.Entities;
using WebsiteBanGiay.Models.Statistics;
using WebsiteBanGiay.Enums;
using WebsiteBanGiay.Helpers;
using WebsiteBanGiay.Models;
using WebsiteBanGiay.Models.Voucher;
using WebsiteBanGiay.Model;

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


        // Lấy chi tiết đơn hàng
        [HttpGet("my/{maDonHang}")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<StatisticOrderDetailModel>> GetMyOrderDetail(
            string maDonHang,
            CancellationToken ct = default)
        {
            var userIdStr = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (string.IsNullOrWhiteSpace(userIdStr))
                return Unauthorized(new { success = false, message = "Người dùng không tồn tại" });

            int userId = int.Parse(userIdStr);

            var order = await _context.OrderLists
                .AsNoTracking()
                .Where(o => o.MaDonHang == maDonHang && o.IdKhachHang == userId)
                .Select(o => new StatisticOrderDetailModel
                {
                    MaDonHang = o.MaDonHang,
                    NgayTaoDon = o.NgayTaoDon,
                    TrangThaiDonHang = o.TrangThaiDonHang,
                    TongTien = o.TongTien,

                    Items = o.PurchaseLists.Select(p => new StatisticOrderItemModel
                    {
                        ProductId = p.MaSanPham,
                        ProductName = p.TenSanPham,
                        Quantity = p.SoLuong,
                        UnitPrice = Math.Round((decimal)p.Price, 2),
                        Image = p.AnhSanPham,
                        Size = p.Size
                    }).ToList(),

                    // ✅ CHỈ THÊM PHẦN NÀY
                    Vouchers = o.OrderVouchers.Select(ov => new StatisticOrderVoucherModel
                    {
                        VoucherId = ov.VoucherId,
                        TypeVoucher = ov.Voucher.TypeVoucher,
                        ValueVoucher = ov.Voucher.ValueVoucher,
                        DescriptionVoucher = ov.Voucher.DescriptionVoucher
                    }).ToList()
                })
                .FirstOrDefaultAsync(ct);

            if (order == null)
                return NotFound(new { success = false, message = "Không tìm thấy đơn hàng" });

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

        // Thống kê danh sách tài khoản admin
        [HttpGet("list_admin")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<PagedResult<AccountModel>>> GetCustomers(
            [FromQuery] int page = 1,
            [FromQuery] int pageSize = 20,
            [FromQuery] string? keyword = null,
            CancellationToken ct = default)
        {
            try
            {

                // Validation
                if (page < 1) page = 1;
                pageSize = Math.Clamp(pageSize, 1, 200);

                // Base query
                var query = _context.AccountLists
                    .AsNoTracking()
                    .Where(a => a.LoaiTaiKhoan == "Admin");

                // Search filter
                if (!string.IsNullOrWhiteSpace(keyword))
                {
                    var kw = keyword.Trim().ToLower();
                    query = query.Where(a =>
                        (a.Email != null && a.Email.ToLower().Contains(kw)) ||
                        (a.SoDienThoai != null && a.SoDienThoai.Contains(kw)) ||
                        (a.TenTaiKhoan != null && a.TenTaiKhoan.ToLower().Contains(kw)));
                }

                // Get total count
                var total = await query.CountAsync(ct);

                // Get paginated data
                var items = await query
                    .OrderByDescending(a => a.CreatedAt)
                    .Skip((page - 1) * pageSize)
                    .Take(pageSize)
                    .Select(a => new AccountModel
                    {
                        Id = a.Id,
                        Email = a.Email,
                        SoDienThoai = a.SoDienThoai,
                        TenTaiKhoan = a.TenTaiKhoan,
                        GioiTinh = a.GioiTinh,
                        NgaySinh = a.NgaySinh,
                        Anh = a.Anh,
                        LoaiTaiKhoan = a.LoaiTaiKhoan,
                        CreatedAt = a.CreatedAt,
                        UpdatedAt = a.UpdatedAt
                    })
                    .ToListAsync(ct);

                return Ok(new PagedResult<AccountModel>
                {
                    Page = page,
                    PageSize = pageSize,
                    TotalItems = total,
                    Items = items
                });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error retrieving customer list with page={Page}, pageSize={PageSize}, keyword={Keyword}",
                    page, pageSize, keyword);
                return StatusCode(500, new { error = "Failed to retrieve customers" });
            }
        }

        // Thống kê tổng số khách hàng
        [HttpGet("users/count")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<object>> GetUserCount(CancellationToken ct = default)
        {
            var totalUsers = await _context.AccountLists
                .CountAsync(a => a.LoaiTaiKhoan == "User", ct);

            return Ok(new { totalUsers });
        }


        // Thống kê số lượng đơn hàng theo trạng thái
        [HttpGet("orders/count-by-status")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<OrderCountStatisticsModel>> GetOrderCountByStatus(CancellationToken ct = default)
        {
            try
            {
                // Lấy label từ enum
                var pendingLabel = OrderStatusCode.Pending.ToLabel();      // "Chờ xác nhận"
                var completedLabel = OrderStatusCode.Completed.ToLabel();  // "Hoàn tất"
                var cancelledLabel = OrderStatusCode.Cancelled.ToLabel();  // "Đã hủy"

                // Đếm tổng số đơn hàng
                var totalOrders = await _context.OrderLists.CountAsync(ct);

                // Đếm số đơn chờ xác nhận
                var pendingOrders = await _context.OrderLists
                    .CountAsync(o => o.TrangThaiDonHang == pendingLabel, ct);

                // Đếm số đơn đã hoàn thành
                var completedOrders = await _context.OrderLists
                    .CountAsync(o => o.TrangThaiDonHang == completedLabel, ct);

                // Đếm số đơn đã hủy
                var cancelledOrders = await _context.OrderLists
                    .CountAsync(o => o.TrangThaiDonHang == cancelledLabel, ct);

                // Tính tổng doanh thu (chỉ từ đơn đã hoàn thành)
                var totalRevenue = await _context.OrderLists
                    .Where(o => o.TrangThaiDonHang == completedLabel)
                    .SumAsync(o => (int?)o.TongTien, ct) ?? 0;

                return Ok(new OrderCountStatisticsModel
                {
                    TotalOrders = totalOrders,
                    PendingOrders = pendingOrders,
                    CompletedOrders = completedOrders,
                    CancelledOrders = cancelledOrders,
                    TotalRevenue = totalRevenue
                });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error getting order count statistics");
                return StatusCode(500, new { error = "Failed to get order count statistics" });
            }
        }


        // Thống kê số lượng sản phẩm đã bán
        [HttpGet("quantitySell/count")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<TotalSoldResponseModel>> GetTotalSoldProducts(
            CancellationToken ct = default)
        {
            try
            {
                var totalSold = await _context.Sizes
                    .AsNoTracking()
                    .SumAsync(s => s.QuantitySell, ct);

                return Ok(new TotalSoldResponseModel
                {
                    TotalQuantitySold = totalSold,
                    Message = "Tổng số lượng sản phẩm đã bán"
                });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error getting total sold products");
                return StatusCode(500, new { error = "Failed to get statistics" });
            }
        }


        // Thống kê số lượng đã bán cho từng sản phẩm
        [HttpGet("products-sold")]
        public async Task<ActionResult<IEnumerable<StatisticProductSoldModel>>> GetProductsSoldStatistics()
        {
            var statistics = await _context.Sizes
                .GroupBy(s => s.ProductId)
                .Select(g => new StatisticProductSoldModel
                {
                    ProductId = g.Key,
                    ProductName = g.First().Product.ProductName, // Adjust property name
                    TotalQuantitySold = g.Sum(s => s.QuantitySell),
                    TotalInventory = g.Sum(s => s.Inventory),
                    Sizes = g.Select(s => new StatisticsSizeModel
                    {
                        Sizes = s.Sizes,
                        QuantitySold = s.QuantitySell,
                        Inventory = s.Inventory
                    }).ToList()
                })
                .OrderByDescending(x => x.TotalQuantitySold)
                .ToListAsync();

            return Ok(statistics);
        }


        // Thống kê đơn hàng đã bán
        // GET: api/statistics/orders-dashboard
        [HttpGet("orders-dashboard")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<StatisticOrdersDashboardModel>> GetOrdersDashboard(
            [FromQuery] DateTime? fromDate = null,
            [FromQuery] DateTime? toDate = null,
        CancellationToken ct = default)
        {
            try
            {
                var completedStatuses = new[]
                {
            OrderStatusCode.Paid.ToLabel(),
            OrderStatusCode.Delivered.ToLabel(),
            OrderStatusCode.Completed.ToLabel()
        };

                // Base query với date filter
                var baseQuery = _context.OrderLists.AsNoTracking();

                if (fromDate.HasValue)
                {
                    baseQuery = baseQuery.Where(o => o.NgayTaoDon >= fromDate.Value);
                }

                if (toDate.HasValue)
                {
                    var endDate = toDate.Value.Date.AddDays(1).AddTicks(-1);
                    baseQuery = baseQuery.Where(o => o.NgayTaoDon <= endDate);
                }

                // Tổng số đơn đã hoàn thành
                var completedQuery = baseQuery.Where(o => completedStatuses.Contains(o.TrangThaiDonHang));
                var totalCompletedOrders = await completedQuery.CountAsync(ct);
                var totalRevenue = await completedQuery.SumAsync(o => o.TongTien, ct);

                // Tổng tất cả đơn hàng (để tính tỷ lệ)
                var totalAllOrders = await baseQuery.CountAsync(ct);

                // CHỈ thống kê 3 trạng thái hoàn thành
                var statusStats = await completedQuery
                    .GroupBy(o => o.TrangThaiDonHang)
                    .Select(g => new StatisticOrderStatusModel
                    {
                        StatusCode = GetStatusCode(g.Key),
                        StatusLabel = g.Key,
                        TotalOrders = g.Count(),
                        TotalRevenue = g.Sum(o => o.TongTien)
                    })
                    .ToListAsync(ct);

                // Top khách hàng mua nhiều nhất (trong đơn đã hoàn thành)
                var topCustomers = await completedQuery
                    .GroupBy(o => new { o.IdKhachHang, o.HoTenKhachHang })
                    .Select(g => new TopCustomerModel
                    {
                        CustomerId = g.Key.IdKhachHang,
                        CustomerName = g.Key.HoTenKhachHang,
                        TotalOrders = g.Count(),
                        TotalSpent = g.Sum(o => o.TongTien)
                    })
                    .OrderByDescending(c => c.TotalSpent)
                    .Take(10)
                    .ToListAsync(ct);

                // Doanh thu theo tháng
                var monthlyStats = await completedQuery
                    .GroupBy(o => new { Year = o.NgayTaoDon.Year, Month = o.NgayTaoDon.Month })
                    .Select(g => new StatisticMonthlyOrderModel
                    {
                        Year = g.Key.Year,
                        Month = g.Key.Month,
                        TotalOrders = g.Count(),
                        TotalRevenue = g.Sum(o => o.TongTien)
                    })
                    .OrderBy(m => m.Year).ThenBy(m => m.Month)
                    .ToListAsync(ct);

                return Ok(new StatisticOrdersDashboardModel
                {
                    TotalCompletedOrders = totalCompletedOrders,
                    TotalRevenue = totalRevenue,
                    TotalAllOrders = totalAllOrders,
                    CompletionRate = totalAllOrders > 0
                        ? Math.Round((totalCompletedOrders / (double)totalAllOrders) * 100, 2)
                        : 0,
                    AverageOrderValue = totalCompletedOrders > 0
                        ? Math.Round(totalRevenue / (double)totalCompletedOrders, 2)
                        : 0,
                    FromDate = fromDate,
                    ToDate = toDate,
                    StatusStatistics = statusStats,  // ✅ Sửa: dùng "statusStats"
                    TopCustomers = topCustomers,
                    MonthlyStatistics = monthlyStats
                });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error getting orders dashboard");
                return StatusCode(500, new { error = "Failed to get dashboard" });
            }
        }

        // ✅ Helper method để map từ string về Enum
        private string GetStatusCode(string statusLabel)
        {
            // Tìm OrderStatusCode tương ứng với label
            foreach (OrderStatusCode code in Enum.GetValues(typeof(OrderStatusCode)))
            {
                if (code.ToLabel() == statusLabel)
                {
                    return code.ToString().ToLowerInvariant();
                }
            }
            return "unknown";
        }


        // Danh sách đơn hàng được lọc theo trạng thái
        // GET: api/orders/filter-by-status
        [HttpGet("filter-by-status")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<PagedResult<OrderListModel>>> FilterOrdersByStatus(
            [FromQuery] List<string>? statuses = null,
            [FromQuery] DateTime? fromDate = null,
            [FromQuery] DateTime? toDate = null,
            [FromQuery] int page = 1,
            [FromQuery] int pageSize = 20,
            [FromQuery] string? sort = "date",  // date|total|customer
            [FromQuery] bool desc = true,
            CancellationToken ct = default)
        {
            try
            {
                if (page <= 0) page = 1;
                if (pageSize <= 0 || pageSize > 200) pageSize = 20;

                // Base query
                var query = _context.OrderLists.AsNoTracking();

                // ✅ Filter theo status
                if (statuses != null && statuses.Any())
                {
                    query = query.Where(o => statuses.Contains(o.TrangThaiDonHang));
                }

                // ✅ Filter theo date
                if (fromDate.HasValue)
                {
                    query = query.Where(o => o.NgayTaoDon >= fromDate.Value);
                }

                if (toDate.HasValue)
                {
                    var endDate = toDate.Value.Date.AddDays(1).AddTicks(-1);
                    query = query.Where(o => o.NgayTaoDon <= endDate);
                }

                // ✅ Sắp xếp
                IOrderedQueryable<OrderList> orderedQuery = (sort?.ToLowerInvariant(), desc) switch
                {
                    ("total", true) => query.OrderByDescending(o => o.TongTien),
                    ("total", false) => query.OrderBy(o => o.TongTien),

                    ("customer", true) => query.OrderByDescending(o => o.HoTenKhachHang),
                    ("customer", false) => query.OrderBy(o => o.HoTenKhachHang),

                    ("date", false) => query.OrderBy(o => o.NgayTaoDon),
                    _ => query.OrderByDescending(o => o.NgayTaoDon)  // Mặc định mới nhất
                };

                // ✅ Phân trang
                var total = await orderedQuery.CountAsync(ct);
                var items = await orderedQuery
                    .Skip((page - 1) * pageSize)
                    .Take(pageSize)
                    .Select(o => new OrderListModel
                    {
                        MaDonHang = o.MaDonHang,
                        IdKhachHang = o.IdKhachHang,
                        HoTenKhachHang = o.HoTenKhachHang,
                        NgayTaoDon = o.NgayTaoDon,
                        TrangThaiDonHang = o.TrangThaiDonHang,
                        TongTien = o.TongTien
                    })
                    .ToListAsync(ct);

                return Ok(new PagedResult<OrderListModel>
                {
                    Page = page,
                    PageSize = pageSize,
                    TotalItems = total,
                    TotalPages = (int)Math.Ceiling(total / (double)pageSize),
                    Items = items
                });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error filtering orders by status");
                return StatusCode(500, new { error = "Failed to filter orders" });
            }
        }


        //Admin lấy danh sách tất cả đơn hàng, sắp xếp theo ngày tạo đơn giảm dần
        [HttpGet]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<IEnumerable<OrderListModel>>> GetAllOrders(
            [FromQuery] int limit = 20,  // ← Mặc định 20, có thể thay đổi
            CancellationToken ct = default)
        {
            try
            {
                // Giới hạn tối đa 100 đơn
                if (limit <= 0 || limit > 100)
                    limit = 20;

                var orders = await _context.OrderLists
                    .AsNoTracking()
                    .OrderByDescending(o => o.NgayTaoDon)
                    .Take(limit)  // ← Lấy số lượng theo tham số
                    .Select(o => new OrderListModel
                    {
                        MaDonHang = o.MaDonHang,
                        IdKhachHang = o.IdKhachHang,
                        HoTenKhachHang = o.HoTenKhachHang,
                        NgayTaoDon = o.NgayTaoDon,
                        TrangThaiDonHang = o.TrangThaiDonHang,
                        TongTien = o.TongTien
                    })
                    .ToListAsync(ct);

                return Ok(orders);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Lỗi khi lấy danh sách đơn hàng", error = ex.Message });
            }
        }


        // Admin lấy chi tiết đơn hàng theo mã đơn hàng
        // GET: api/orders/admin/{maDonHang}
        [HttpGet("admin/{maDonHang}")]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<StatisticOrderDetailModel>> GetOrderDetailAdmin(
            string maDonHang,
            CancellationToken ct = default)
        {
            var order = await _context.OrderLists
                .AsNoTracking()
                .Where(o => o.MaDonHang == maDonHang)  // ← Không check IdKhachHang
                .Select(o => new StatisticOrderDetailModel
                {
                    MaDonHang = o.MaDonHang,
                    IdKhachHang = o.IdKhachHang,
                    HoTenKhachHang = o.HoTenKhachHang,
                    SoDienThoai = o.IdKhachHangNavigation.SoDienThoai,
                    Address = o.IdKhachHangNavigation.Address,
                    NgayTaoDon = o.NgayTaoDon,
                    TrangThaiDonHang = o.TrangThaiDonHang,
                    TongTien = o.TongTien,

                    Items = o.PurchaseLists.Select(p => new StatisticOrderItemModel
                    {
                        ProductId = p.MaSanPham,
                        ProductName = p.TenSanPham,
                        Size = p.Size,
                        Quantity = p.SoLuong,
                        UnitPrice = Math.Round((decimal)p.Price, 2),
                        Image = p.AnhSanPham
                    }).ToList(),

                    Vouchers = o.OrderVouchers.Select(ov => new StatisticOrderVoucherModel
                    {
                        VoucherId = ov.VoucherId,
                        TypeVoucher = ov.Voucher.TypeVoucher,
                        ValueVoucher = ov.Voucher.ValueVoucher,
                        DescriptionVoucher = ov.Voucher.DescriptionVoucher
                    }).ToList()
                })
                .FirstOrDefaultAsync(ct);

            if (order == null)
                return NotFound(new { success = false, message = "Không tìm thấy đơn hàng" });

            return Ok(order);
        }
    }
}
