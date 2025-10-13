namespace WebsiteBanGiay.Models.Account
{
    public class ProfileResponseModel
    {
        public int Id { get; set; }
        public string Email { get; set; } = "";
        public string TenTaiKhoan { get; set; } = "";
        public string? SoDienThoai { get; set; }
        public string? GioiTinh { get; set; }
        public DateOnly? NgaySinh { get; set; }
        public string? Anh { get; set; }
        public string? Address { get; set; }
        public DateTime UpdatedAt { get; set; }
    }
}
