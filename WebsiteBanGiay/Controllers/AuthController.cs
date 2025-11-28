using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using WebsiteBanGiay.Repositories.Detail;
using WebsiteBanGiay.Services;
using WebsiteBanGiay.Repositories;
using WebsiteBanGiay.Models;
using Microsoft.CodeAnalysis.Scripting;
using NuGet.Protocol.Plugins;
using Microsoft.AspNetCore.Identity.Data;
using WebsiteBanGiay.Model;
using WebsiteBanGiay.Models.Account;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;
using System.Linq;
using WebsiteBanGiay.Entities;
using Microsoft.EntityFrameworkCore;
using System.Text.RegularExpressions;
using System.Globalization;


namespace WebsiteBanGiay.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly QuanLyBanGiayContext _context;
        private readonly IAuthRepository _authRepo;
        private readonly JwtTokenService _jwtTokenService;
        private readonly IEmailService _emailService;
        private readonly ILogger<AuthController> _logger;
        private readonly long _maxSize = 5 * 1024 * 1024; // 5MB
        private static readonly string[] _allowExt = { ".jpg", ".jpeg", ".png", ".gif", ".webp" };

        // Dictionary lưu OTP tạm thời: key = email, value = (otp, expiry time)
        private static readonly Dictionary<string, (string Otp, DateTime Expiry)> _otpStorage = new();
        private static readonly object _otpLock = new();

        public AuthController(QuanLyBanGiayContext context, IAuthRepository authRepo, JwtTokenService jwtTokenService, IEmailService emailService, ILogger<AuthController> logger)
        {
            _context = context;
            _authRepo = authRepo;
            _jwtTokenService = jwtTokenService;
            _emailService = emailService;
            _logger = logger;
        }

        // Đăng nhập người dùng bình thường
        [HttpPost("login")]
        public async Task<ActionResult<LoginResponseModel>> Login([FromBody] LoginRequestModel req)
        {
            if (string.IsNullOrWhiteSpace(req.TaiKhoan) || string.IsNullOrWhiteSpace(req.MatKhau))
                return BadRequest(new LoginResponseModel { Success = false, Message = "Thiếu tài khoản hoặc mật khẩu" });

            var taiKhoan = req.TaiKhoan.Trim();

            // Tìm tài khoản theo email hoặc số điện thoại
            var accountEntity = await _context.AccountLists
                .FirstOrDefaultAsync(a => a.Email == taiKhoan || a.SoDienThoai == taiKhoan);

            if (accountEntity == null)
                return Unauthorized(new LoginResponseModel { Success = false, Message = "Tài khoản hoặc mật khẩu không đúng" });

            if (!BCrypt.Net.BCrypt.Verify(req.MatKhau, accountEntity.MatKhau))
                return Unauthorized(new LoginResponseModel { Success = false, Message = "Tài khoản hoặc mật khẩu không đúng" });

            // Kiểm tra loại tài khoản
            if (!string.Equals(accountEntity.LoaiTaiKhoan, "User", StringComparison.OrdinalIgnoreCase))
                return Unauthorized(new LoginResponseModel { Success = false, Message = "Tài khoản không có quyền truy cập" });

            // Map entity to model
            var account = new AccountModel
            {
                Id = accountEntity.Id,
                Email = accountEntity.Email,
                SoDienThoai = accountEntity.SoDienThoai,
                TenTaiKhoan = accountEntity.TenTaiKhoan,
                // GioiTinh = accountEntity.GioiTinh,
                // NgaySinh = accountEntity.NgaySinh,
                // Anh = accountEntity.Anh,
                // LoaiTaiKhoan = accountEntity.LoaiTaiKhoan
            };

            var token = _jwtTokenService.CreateToken(account);
            return Ok(new LoginResponseModel { Success = true, Token = token, Account = account });
        }

        // Đăng nhập Admin
        [HttpPost("login/admin")]
        public async Task<ActionResult<LoginResponseModel>> LoginAdmin([FromBody] LoginRequestModel req)
        {
            if (string.IsNullOrWhiteSpace(req.TaiKhoan) || string.IsNullOrWhiteSpace(req.MatKhau))
                return BadRequest(new LoginResponseModel { Success = false, Message = "Thiếu tài khoản hoặc mật khẩu" });

            var taiKhoan = req.TaiKhoan.Trim();

            // Tìm tài khoản theo email hoặc số điện thoại
            var accountEntity = await _context.AccountLists
                .FirstOrDefaultAsync(a => a.Email == taiKhoan || a.SoDienThoai == taiKhoan);

            if (accountEntity == null)
                return Unauthorized(new LoginResponseModel { Success = false, Message = "Tài khoản hoặc mật khẩu không đúng" });

            if (!BCrypt.Net.BCrypt.Verify(req.MatKhau, accountEntity.MatKhau))
                return Unauthorized(new LoginResponseModel { Success = false, Message = "Tài khoản hoặc mật khẩu không đúng" });

            // Kiểm tra loại tài khoản Admin
            if (!string.Equals(accountEntity.LoaiTaiKhoan, "Admin", StringComparison.OrdinalIgnoreCase))
                return Unauthorized(new LoginResponseModel { Success = false, Message = "Tài khoản không có quyền quản trị" });

            // Map entity to model
            var account = new AccountModel
            {
                Id = accountEntity.Id,
                Email = accountEntity.Email,
                SoDienThoai = accountEntity.SoDienThoai,
                TenTaiKhoan = accountEntity.TenTaiKhoan,
                // GioiTinh = accountEntity.GioiTinh,
                // NgaySinh = accountEntity.NgaySinh,
                // Anh = accountEntity.Anh,
                // LoaiTaiKhoan = accountEntity.LoaiTaiKhoan
            };

            var token = _jwtTokenService.CreateToken(account);
            return Ok(new LoginResponseModel { Success = true, Token = token, Account = account });
        }


        // Đăng ký
        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] RegisterRequestModel req)
        {
            // Validate: chỉ được đăng ký bằng email HOẶC số điện thoại, không cả hai
            var hasEmail = !string.IsNullOrWhiteSpace(req.Email);
            var hasPhone = !string.IsNullOrWhiteSpace(req.SoDienThoai);

            if (!hasEmail && !hasPhone)
                return BadRequest(new { Success = false, Message = "Vui lòng nhập email hoặc số điện thoại" });

            if (hasEmail && hasPhone)
                return BadRequest(new { Success = false, Message = "Chỉ được đăng ký bằng email hoặc số điện thoại, không cả hai" });

            // Kiểm tra email đã tồn tại
            if (hasEmail)
            {
                var existingByEmail = await _context.AccountLists
                    .AnyAsync(a => a.Email == req.Email.Trim());
                if (existingByEmail)
                    return Conflict(new { Success = false, Message = "Email đã tồn tại" });
            }

            // Kiểm tra số điện thoại đã tồn tại
            if (hasPhone)
            {
                var existingByPhone = await _context.AccountLists
                    .AnyAsync(a => a.SoDienThoai == req.SoDienThoai.Trim());
                if (existingByPhone)
                    return Conflict(new { Success = false, Message = "Số điện thoại đã tồn tại" });
            }

            var account = new AccountModel
            {
                Email = hasEmail ? req.Email!.Trim() : null,
                SoDienThoai = hasPhone ? req.SoDienThoai!.Trim() : null,
                TenTaiKhoan = req.TenTaiKhoan,
                // GioiTinh = req.GioiTinh,
                // NgaySinh = req.NgaySinh,
                // Anh = req.Anh,
                LoaiTaiKhoan = "User" // mặc định
            };

            var created = await _authRepo.RegisterAsync(account, req.MatKhau);

            return Ok(new { Success = true, Message = "Đăng ký thành công", Account = new {
                created.Id,
                created.Email,
                created.TenTaiKhoan,
                created.SoDienThoai
            } });
        }


        // Đăng xuất
        [HttpPost("logout")]
        [Authorize]
        public IActionResult Logout()
        {
            var userId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            _logger.LogInformation($"User {userId} logged out");

            return Ok(new { success = true, message = "Đăng xuất thành công" });
        }

        // Lấy thông tin người dùng
        [HttpGet("profile")]
        [Authorize]
        public async Task<ActionResult<ProfileResponseModel>> GetProfile(CancellationToken ct)
        {
            var customerId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (customerId == null)
                return Unauthorized(new { Success = false, Message = "Không xác dịnh người dùng" });
            var acc = await _context.AccountLists.FirstOrDefaultAsync(a => a.Id == int.Parse(customerId), ct);
            if (acc == null)
                return NotFound(new { Success = false, Message = "Người dùng không tồn tại" });
            return Ok(new ProfileResponseModel
            {
                Id = acc.Id,
                Email = acc.Email,
                TenTaiKhoan = acc.TenTaiKhoan,
                SoDienThoai = acc.SoDienThoai,
                Anh = acc.Anh,
                GioiTinh = acc.GioiTinh,
                NgaySinh = acc.NgaySinh,
                Address = acc.Address,
                UpdatedAt = acc.UpdatedAt
            });
        }


        // Chỉnh sửa thông tin người dùng
        [HttpPatch("profile")]
        [Authorize]

        public async Task<ActionResult<ProfileResponseModel>> UpdateProfile([FromBody] UpdateProfileRequestModel req, CancellationToken ct)
        {
            var customerId = User.FindFirstValue(ClaimTypes.NameIdentifier);

            if (customerId == null)
                return Unauthorized(new { Success = false, Message = "Không xác dịnh người dùng" });
            
            var acc = await _context.AccountLists.FirstOrDefaultAsync(a => a.Id == int.Parse(customerId), ct);
            if (acc == null)
                return NotFound(new { Success = false, Message = "Người dùng không tồn tại" });

            // Cập nhật thông tin
            if (!string.IsNullOrWhiteSpace(req.TenTaiKhoan))
                acc.TenTaiKhoan = req.TenTaiKhoan.Trim();

            // Cập nhật số điện thoại
            if (!string.IsNullOrWhiteSpace(req.SoDienThoai))
            {
                var phone = NormalizePhoneVN(req.SoDienThoai);
                if (phone == null)
                    return BadRequest(new { field = "SoDienThoai", message = "Số điện thoại không hợp lệ." });

                var existed = await _context.AccountLists
                    .AnyAsync(x => x.Id != int.Parse(customerId) && x.SoDienThoai == phone, ct);
                if (existed)
                    return Conflict(new { field = "SoDienThoai", message = "Số điện thoại đã tồn tại. Vui lòng sử dụng số diện thoại khác!" });

                acc.SoDienThoai = phone;
            }

            // Cập nhật ngày sinh và giới tính
            if (!string.IsNullOrWhiteSpace(req.GioiTinh))
                acc.GioiTinh = req.GioiTinh;

            if (!string.IsNullOrWhiteSpace(req.NgaySinh))
            {
                if (!DateTime.TryParseExact(req.NgaySinh, "dd/MM/yyyy",
                        CultureInfo.GetCultureInfo("vi-VN"),
                        DateTimeStyles.None, out var dob))
                    return BadRequest(new { field = "NgaySinh", message = "Ngày sinh phải dạng dd/MM/yyyy." });

                acc.NgaySinh = DateOnly.FromDateTime(dob);
            }

            // Cập nhật địa chỉ
            if (req.Address != null) // cho phép clear = "" nếu muốn
            {
                var address = req.Address.Trim();
                if (address.Length > 255)
                    return BadRequest(new { field = "Address", message = "Địa chỉ tối đa 255 ký tự." });
                acc.Address = address;
            }

            acc.UpdatedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync(ct);

            return Ok(new ProfileResponseModel
            {
                Id = acc.Id,
                Email = acc.Email,
                TenTaiKhoan = acc.TenTaiKhoan,
                SoDienThoai = acc.SoDienThoai,
                GioiTinh = acc.GioiTinh,
                NgaySinh = acc.NgaySinh,
                Address = acc.Address,
                UpdatedAt = acc.UpdatedAt
            });
        }

        private static string? NormalizePhoneVN(string raw)
        {
            var s = Regex.Replace(raw, @"\s+|-", "");
            if (Regex.IsMatch(s, @"^\+84\d{9}$")) return s;
            if (Regex.IsMatch(s, @"^0\d{9}$")) return s;
            return null;
        }


        // Chỉnh sửa ảnh người dùng
        //[HttpPost("profile/avatar")]
        //[Authorize]
        //public async Task<IActionResult> UploadAvatar([FromForm] IFormFile file, CancellationToken ct)
        //{
        //    if (file == null || file.Length == 0)
        //        return BadRequest(new { message = "Chưa chọn file." });

        //    if (file.Length > _maxSize)
        //        return BadRequest(new { message = "Ảnh vượt quá 5MB." });

        //    var ext = Path.GetExtension(file.FileName).ToLowerInvariant();
        //    if (!_allowExt.Contains(ext))
        //        return BadRequest(new { message = "Định dạng ảnh không hợp lệ. Hỗ trợ: .jpg, .jpeg, .png, .gif, .webp" });

        //    if (!file.ContentType.StartsWith("image/", StringComparison.OrdinalIgnoreCase))
        //        return BadRequest(new { message = "File không phải là ảnh." });

        //    // Lấy user hiện tại
        //    var idClaim = User.FindFirstValue(ClaimTypes.NameIdentifier);
        //    if (!int.TryParse(idClaim, out var userId))
        //        return Unauthorized(new { message = "Không xác định người dùng." });

        //    // Tạo thư mục & tên file
        //    var today = DateTime.UtcNow;
        //    var folder = Path.Combine("wwwroot", "uploads", "avatars", userId.ToString(), today.ToString("yyyy"), today.ToString("MM"));
        //    Directory.CreateDirectory(folder);
        //    var fileName = $"{Guid.NewGuid():N}{ext}";
        //    var physicalPath = Path.Combine(folder, fileName);

        //    // Lưu file mới
        //    using (var fs = new FileStream(physicalPath, FileMode.Create))
        //        await file.CopyToAsync(fs, ct);

        //    var relativePath = $"/uploads/avatars/{userId}/{today:yyyy}/{today:MM}/{fileName}";
        //    var absoluteUrl = $"{Request.Scheme}://{Request.Host}{relativePath}";

        //    // Lưu DB + lấy đường dẫn cũ
        //    var acc = await _context.AccountLists.FirstOrDefaultAsync(x => x.Id == userId, ct);
        //    if (acc == null) return NotFound(new { message = "Tài khoản không tồn tại." });

        //    var oldRelativePath = acc.Anh;              // có thể là null hoặc URL ngoài
        //    acc.Anh = relativePath;                     // lưu path tương đối (khuyến nghị)
        //    acc.UpdatedAt = DateTime.UtcNow;
        //    await _context.SaveChangesAsync(ct);

        //    // XÓA AVATAR CŨ (an toàn, best-effort)
        //    TryDeleteOldAvatarSafely(oldRelativePath);

        //    return Ok(new
        //    {
        //        avatarUrl = absoluteUrl, // FE hiển thị
        //        path = relativePath      // nếu cần lưu thêm ở FE
        //    });
        //}

        ///// <summary>
        ///// Chỉ xóa file trong wwwroot/uploads/avatars; bỏ qua URL ngoài hoặc đường dẫn bất thường.
        ///// </summary>
        //private void TryDeleteOldAvatarSafely(string? oldRelativePath)
        //{
        //    try
        //    {
        //        if (string.IsNullOrWhiteSpace(oldRelativePath)) return;

        //        // Bỏ qua nếu là URL tuyệt đối (http/https) hoặc không bắt đầu bằng /uploads/avatars
        //        if (oldRelativePath.StartsWith("http://", StringComparison.OrdinalIgnoreCase) ||
        //            oldRelativePath.StartsWith("https://", StringComparison.OrdinalIgnoreCase) ||
        //            !oldRelativePath.Replace('\\', '/').StartsWith("/uploads/avatars/", StringComparison.OrdinalIgnoreCase))
        //            return;

        //        // Map sang physical path an toàn
        //        var webRoot = Path.GetFullPath(Path.Combine(AppContext.BaseDirectory, "..", "..", "..", "wwwroot"));
        //        if (!Directory.Exists(webRoot))
        //            return;

        //        var candidate = oldRelativePath.TrimStart('/', '\\'); // uploads/avatars/...
        //        var physical = Path.GetFullPath(Path.Combine(webRoot, candidate));

        //        // Chống path traversal: physical phải nằm bên trong wwwroot/uploads/avatars
        //        var avatarsRoot = Path.GetFullPath(Path.Combine(webRoot, "uploads", "avatars"));
        //        if (!physical.StartsWith(avatarsRoot, StringComparison.OrdinalIgnoreCase))
        //            return;

        //        if (System.IO.File.Exists(physical))
        //            System.IO.File.Delete(physical);
        //    }
        //    catch
        //    {
        //        // best-effort: không ném lỗi; có thể log lại nếu cần
        //    }
        //}


            /// <summary>
            /// Trả về null nếu mạnh; ngược lại trả lý do yếu.
            /// </summary>
        private static string? ValidatePasswordStrength(string pwd, string? email, string? phone, string? username)
        {
            if (pwd.Length < 8) return "Mật khẩu phải có ít nhất 8 ký tự.";
            if (!pwd.Any(char.IsUpper)) return "Mật khẩu phải có ít nhất 1 chữ hoa.";
            if (!pwd.Any(char.IsLower)) return "Mật khẩu phải có ít nhất 1 chữ thường.";
            if (!pwd.Any(char.IsDigit)) return "Mật khẩu phải có ít nhất 1 chữ số.";
            if (!pwd.Any(ch => "!@#$%^&*()_+-=[]{}|;:'\",.<>?/\\`~".Contains(ch)))
                return "Mật khẩu phải có ít nhất 1 ký tự đặc biệt.";
            // Tránh trùng các thông tin dễ đoán
            string p = pwd.ToLowerInvariant();
            if (!string.IsNullOrWhiteSpace(email) && p.Contains(email.ToLowerInvariant().Split('@')[0]))
                return "Mật khẩu không nên chứa phần tên email.";
            if (!string.IsNullOrWhiteSpace(username) && p.Contains(username.ToLowerInvariant()))
                return "Mật khẩu không nên chứa tên tài khoản.";
            if (!string.IsNullOrWhiteSpace(phone) && phone.All(char.IsDigit) && p.Contains(phone))
                return "Mật khẩu không nên chứa số điện thoại.";
            return null;
        }

        // API quên mật khẩu - gửi OTP
        [HttpPost("forgot-password")]
        public async Task<IActionResult> ForgotPassword([FromBody] ForgotPasswordRequestModel req, CancellationToken ct)
        {
            if (string.IsNullOrWhiteSpace(req.Email))
                return BadRequest(new { success = false, message = "Vui lòng nhập email." });

            // Kiểm tra email có tồn tại trong hệ thống không
            var account = await _context.AccountLists.FirstOrDefaultAsync(a => a.Email == req.Email.Trim(), ct);
            if (account == null)
                return NotFound(new { success = false, message = "Email không tồn tại trong hệ thống." });

            // Tạo mã OTP 6 số
            var random = new Random();
            var otp = random.Next(100000, 999999).ToString();

            // Lưu OTP vào dictionary với thời gian hết hạn 5 phút
            var expiry = DateTime.UtcNow.AddMinutes(5);
            lock (_otpLock)
            {
                _otpStorage[req.Email.Trim().ToLowerInvariant()] = (otp, expiry);
            }

            // Gửi email OTP
            var emailSent = await _emailService.SendOtpEmailAsync(req.Email.Trim(), otp);

            if (!emailSent)
            {
                _logger.LogError($"Failed to send OTP email to {req.Email}");
                return StatusCode(500, new { success = false, message = "Không thể gửi email. Vui lòng thử lại sau." });
            }

            _logger.LogInformation($"OTP sent to {req.Email}");
            return Ok(new { success = true, message = "Mã OTP đã được gửi đến email của bạn. Vui lòng kiểm tra hộp thư." });
        }

        // API xác thực OTP và đổi mật khẩu
        [HttpPost("reset-password")]
        public async Task<IActionResult> ResetPassword([FromBody] ResetPasswordRequestModel req, CancellationToken ct)
        {
            if (string.IsNullOrWhiteSpace(req.Email) ||
                string.IsNullOrWhiteSpace(req.Otp) ||
                string.IsNullOrWhiteSpace(req.NewPassword) ||
                string.IsNullOrWhiteSpace(req.ConfirmPassword))
                return BadRequest(new { success = false, message = "Vui lòng nhập đầy đủ thông tin." });

            if (req.NewPassword != req.ConfirmPassword)
                return BadRequest(new { field = "ConfirmPassword", message = "Xác nhận mật khẩu không khớp." });

            var email = req.Email.Trim().ToLowerInvariant();

            // Kiểm tra OTP
            lock (_otpLock)
            {
                if (!_otpStorage.TryGetValue(email, out var otpData))
                    return BadRequest(new { success = false, message = "Mã OTP không hợp lệ hoặc đã hết hạn." });

                // Kiểm tra thời gian hết hạn
                if (DateTime.UtcNow > otpData.Expiry)
                {
                    _otpStorage.Remove(email);
                    return BadRequest(new { success = false, message = "Mã OTP đã hết hạn. Vui lòng yêu cầu mã mới." });
                }

                // Kiểm tra mã OTP
                if (otpData.Otp != req.Otp.Trim())
                    return BadRequest(new { success = false, message = "Mã OTP không đúng." });

                // Xóa OTP sau khi xác thực thành công
                _otpStorage.Remove(email);
            }

            // Tìm tài khoản
            var account = await _context.AccountLists.FirstOrDefaultAsync(a => a.Email == req.Email.Trim(), ct);
            if (account == null)
                return NotFound(new { success = false, message = "Tài khoản không tồn tại." });

            // Validate độ mạnh mật khẩu mới
            var weakReason = ValidatePasswordStrength(req.NewPassword, account.Email, account.SoDienThoai, account.TenTaiKhoan);
            if (weakReason != null)
                return BadRequest(new { field = "NewPassword", message = weakReason });

            // Hash và lưu mật khẩu mới
            account.MatKhau = BCrypt.Net.BCrypt.HashPassword(req.NewPassword, workFactor: 11);
            account.UpdatedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync(ct);

            _logger.LogInformation($"Password reset successfully for {req.Email}");
            return Ok(new { success = true, message = "Đặt lại mật khẩu thành công. Vui lòng đăng nhập với mật khẩu mới." });
        }

        // [Authorize] // Yêu cầu phải có Token hợp lệ
        // [HttpPost("change-password")]
        // public async Task<IActionResult> ChangePassword([FromBody] ChangePasswordRequestModel model)
        // {
        //     if (!ModelState.IsValid)
        //         return BadRequest(ModelState);

        //     // 1. Lấy User ID từ Token của người dùng đang đăng nhập
        //     var userId = User.FindFirstValue(ClaimTypes.NameIdentifier) 
        //                  ?? User.FindFirstValue("UserId"); // Kiểm tra cả 2 loại claim thường dùng

        //     if (string.IsNullOrEmpty(userId))
        //     {
        //         return Unauthorized(new { message = "Không xác định được người dùng." });
        //     }
        //     var result = await _authRepo.ChangePasswordAsync(userId, model.CurrentPassword, model.NewPassword);

        //     if (result.Success)
        //     {
        //         return Ok(new { message = "Đổi mật khẩu thành công!" });
        //     }
        //     else
        //     {
        //         return BadRequest(new { message = result.Message ?? "Đổi mật khẩu thất bại. Kiểm tra lại mật khẩu cũ." });
        //     }


        // }

        [HttpPost("change-password")]
[Authorize]
public async Task<IActionResult> ChangePassword([FromBody] ChangePasswordRequestModel req, CancellationToken ct)
{
    if (string.IsNullOrWhiteSpace(req.CurrentPassword) ||
    string.IsNullOrWhiteSpace(req.NewPassword) ||
    string.IsNullOrWhiteSpace(req.ConfirmPassword))
        return BadRequest(new { message = "Vui lòng nhập đầy đủ thông tin." });

    if (req.NewPassword != req.ConfirmPassword)
        return BadRequest(new { field = "ConfirmPassword", message = "Xác nhận mật khẩu không khớp." });

    var idClaim = User.FindFirstValue(ClaimTypes.NameIdentifier);
    if (!int.TryParse(idClaim, out var userId))
        return Unauthorized(new { message = "Không xác định người dùng." });

    var acc = await _context.AccountLists.FirstOrDefaultAsync(x => x.Id == userId, ct);
    if (acc == null) return NotFound(new { message = "Tài khoản không tồn tại." });

    // 3) Xác thực mật khẩu hiện tại (MatKhau đang lưu BCrypt hash)
    //    Nếu hệ thống cũ vẫn lưu plain-text, cần migrate sang hash trước khi dùng Verify.
    bool currentOk;
    try
    {
        currentOk = BCrypt.Net.BCrypt.Verify(req.CurrentPassword, acc.MatKhau);
    }
    catch
    {
        // Trường hợp MatKhau không phải là hash hợp lệ
        return StatusCode(500, new { message = "Dữ liệu mật khẩu không hợp lệ. Cần migrate sang lưu dạng hash." });
    }

    if (!currentOk)
        return BadRequest(new { field = "CurrentPassword", message = "Mật khẩu hiện tại không đúng." });

    // 4) Chặn trùng mật khẩu cũ
    if (BCrypt.Net.BCrypt.Verify(req.NewPassword, acc.MatKhau))
        return BadRequest(new { field = "NewPassword", message = "Mật khẩu mới không được trùng mật khẩu hiện tại." });

    // 5) Validate độ mạnh mật khẩu mới
    var weakReason = ValidatePasswordStrength(req.NewPassword, acc.Email, acc.SoDienThoai, acc.TenTaiKhoan);
    if (weakReason != null)
        return BadRequest(new { field = "NewPassword", message = weakReason });

    // 6) Hash mật khẩu mới + lưu DB
    //    WorkFactor 10–12 là hợp lý. Có thể tăng nếu server khoẻ.
    acc.MatKhau = BCrypt.Net.BCrypt.HashPassword(req.NewPassword, workFactor: 11);
    acc.UpdatedAt = DateTime.UtcNow;

    await _context.SaveChangesAsync(ct);
    return Ok(new { message = "Đổi mật khẩu thành công." });
}
    }
}

    

