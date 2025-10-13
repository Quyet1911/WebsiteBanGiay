namespace WebsiteBanGiay.Models
{
    public class AddToCartRequestModel
    {
        public int CustomerId { get; set; }
        public string TenKhachHang { get; set; } = "";
        public string ProductId { get; set; } = "";
        public string TenSanPham { get; set; } = "";
        public string AnhSanPham { get; set; } = "";
        public string Size { get; set; } = "";
        public int SoLuong { get; set; }
        public double Price { get; set; }
    }
}
