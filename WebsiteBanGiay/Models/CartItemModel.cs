namespace WebsiteBanGiay.Models
{
    public class CartItemModel
    {
        public int Stt { get; set; }  // ID của item trong giỏ hàng (dùng cho checkout)
        public string ProductId { get; set; } = "";
        public string TenSanPham { get; set; } = "";
        public string AnhSanPham { get; set; } = "";
        public string Size { get; set; } = "";
        public int SoLuong { get; set; }
        public double Price { get; set; }
    }
}
