using WebsiteBanGiay.Entities;

namespace WebsiteBanGiay.Models
{
    public class RegisterRequestModel
    {
        public string Email { get; set; } = null!;

        public string SoDienThoai { get; set; } = null!;

        public string TenTaiKhoan { get; set; } = null!;
        public string MatKhau { get; set; } = null!;

        public string? GioiTinh { get; set; }

        public DateOnly? NgaySinh { get; set; }

        public string Anh { get; set; } = null!;
    }
}
