using System.Data;
using Microsoft.Data.SqlClient;
using WebsiteBanGiay.Model;
using WebsiteBanGiay.Models;
using BCrypt.Net;

namespace WebsiteBanGiay.Repositories.Detail
{
    public class AuthRepository : IAuthRepository
    {
        private readonly string _connStr;
        public AuthRepository(IConfiguration configuration)
        {
            _connStr = configuration.GetConnectionString("DefaultConnection");
        }
        public async Task<(AccountModel account, string passwordHash)?> GetByUserNameAsync(string username)
        {
            using var conn = new SqlConnection(_connStr);
            using var cmd = new SqlCommand("SELECT * FROM account_list WHERE email = @username OR so_dien_thoai = @username", conn);

            cmd.Parameters.AddWithValue("@username", username);
            await conn.OpenAsync();
            using var rd = await cmd.ExecuteReaderAsync(CommandBehavior.SingleRow);
            if (!await rd.ReadAsync()) return null;

            var account = new AccountModel
            {
                Id = rd.GetInt32(0),
                Email = rd.IsDBNull(1) ? null : rd.GetString(1),
                SoDienThoai = rd.IsDBNull(2) ? null : rd.GetString(2),
                TenTaiKhoan = rd.IsDBNull(4) ? "" : rd.GetString(4),
                GioiTinh = rd.IsDBNull(5) ? null : rd.GetString(5),
                NgaySinh = rd.IsDBNull(6) ? null : DateOnly.FromDateTime(rd.GetDateTime(6)),
                Anh = rd.IsDBNull(7) ? null : rd.GetString(7),
                LoaiTaiKhoan = rd.GetString(8),
                CreatedAt = rd.GetDateTime(9),
                UpdatedAt = rd.GetDateTime(10)
            };
            var Password = rd.GetString(3);
            return(account, Password);
        }

        public async Task<AccountModel> RegisterAsync(AccountModel account, string password)
        {
            var passwordHash = BCrypt.Net.BCrypt.HashPassword(password);
            using var conn = new SqlConnection(_connStr);
            using var cmd = new SqlCommand(@"INSERT INTO account_list (email, so_dien_thoai, mat_khau, ten_tai_khoan, gioi_tinh, ngay_sinh, anh, loai_tai_khoan, created_at, updated_at)
                                            VALUES (@Email, @SoDienThoai, @MatKhau, @TenTaiKhoan, @GioiTinh, @NgaySinh, @Anh, @LoaiTaiKhoan, @CreatedAt, @UpdatedAt);
                                            SELECT SCOPE_IDENTITY();", conn);
            cmd.Parameters.AddWithValue("@Email", (object?)account.Email ?? DBNull.Value);
            cmd.Parameters.AddWithValue("@SoDienThoai", (object?)account.SoDienThoai ?? DBNull.Value);
            cmd.Parameters.AddWithValue("@MatKhau", passwordHash);
            cmd.Parameters.AddWithValue("@TenTaiKhoan", string.IsNullOrEmpty(account.TenTaiKhoan) ? (object)DBNull.Value : account.TenTaiKhoan);
            cmd.Parameters.AddWithValue("@GioiTinh", string.IsNullOrEmpty(account.GioiTinh) ? (object)DBNull.Value : account.GioiTinh);
            cmd.Parameters.AddWithValue("@NgaySinh", account.NgaySinh.HasValue ? account.NgaySinh.Value.ToDateTime(new TimeOnly(0, 0)) : (object)DBNull.Value);
            cmd.Parameters.AddWithValue("@Anh", (object?)account.Anh ?? DBNull.Value);
            cmd.Parameters.AddWithValue("@LoaiTaiKhoan", account.LoaiTaiKhoan);
            cmd.Parameters.AddWithValue("@CreatedAt", DateTime.UtcNow);
            cmd.Parameters.AddWithValue("@UpdatedAt", DateTime.UtcNow);
            await conn.OpenAsync();
            var id = Convert.ToInt32(await cmd.ExecuteScalarAsync());

            account.Id = id;
            account.CreatedAt = DateTime.UtcNow;
            account.UpdatedAt = DateTime.UtcNow;

            return account;
        }
    }
}
