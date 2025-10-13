namespace WebsiteBanGiay.Models.Account
{
    public class UpdateProfileRequestModel
    {
        public string? TenTaiKhoan { get; set; }
        public string? SoDienThoai { get; set; }
        public string? GioiTinh { get; set; }     // "Nam" / "Nữ" / "Khác"
        public string? NgaySinh { get; set; }     // "dd/MM/yyyy"
        public string? Address { get; set; }
        public string? Anh { get; set; }          // link ảnh đại diện
    }
}
