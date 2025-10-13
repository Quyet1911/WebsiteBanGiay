using WebsiteBanGiay.Model;

namespace WebsiteBanGiay.Models
{
    public class LoginResponseModel
    {
        public bool Success { get; set; }
        public string? Message { get; set; }
        public string? Token { get; set; }
        public AccountModel? Account { get; set; } // trả về thông tin user (không bao gồm mật khẩu)
    }
}
