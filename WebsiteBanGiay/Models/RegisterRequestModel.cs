namespace WebsiteBanGiay.Models
{
    public class RegisterRequestModel
    {
        public string? Email { get; set; }

        public string? SoDienThoai { get; set; }

        public string TenTaiKhoan { get; set; } = null!;

        public string MatKhau { get; set; } = null!;
    }
}
