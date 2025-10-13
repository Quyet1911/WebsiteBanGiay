namespace WebsiteBanGiay.Models
{
    public class CreateOrderItemModel
    {
        public string MaSanPham { get; set; } = "";
        public string TenSanPham { get; set; } = "";
        public string AnhSanPham { get; set; } = "";
        public string Size { get; set; } = "";
        public int SoLuong { get; set; }
        public double Price { get; set; }
    }
}
