namespace WebsiteBanGiay.Models.Statistics
{
    public class StatisticOrderItemModel
    {
        public string ProductId { get; set; } = default!; // MaSanPham
        public string ProductName { get; set; } = default!; // TenSanPham
        public int Quantity { get; set; }             // SoLuong
        public decimal UnitPrice { get; set; }             // Price (nên decimal)
        public string? Image { get; set; }             // AnhSanPham
        public string? Size { get; set; }             // Size
        public decimal Subtotal => UnitPrice * Quantity;
    }
}
