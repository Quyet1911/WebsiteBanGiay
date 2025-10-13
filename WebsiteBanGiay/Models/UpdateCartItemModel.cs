namespace WebsiteBanGiay.Models
{
    public class UpdateCartItemModel
    {
        public int CustomerId { get; set; }
        public string ProductId { get; set; } = null!;
        public string? Size { get; set; }      // size hiện tại (nếu có)
        public string? NewSize { get; set; }   // đổi size (nếu có)
        public int? NewQuantity { get; set; }      // số lượng mới (>0)
    }
}
