namespace WebsiteBanGiay.Models
{
    public class LoginRequestModel
    {
        // Có thể là email hoặc số điện thoại
        public string TaiKhoan { get; set; } = "";
        public string MatKhau { get; set; } = "";
    }
}
