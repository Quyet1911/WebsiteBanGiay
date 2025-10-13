namespace WebsiteBanGiay.Models
{
    public class OrderRequestModel
    {
        public int IdKhachHang { get; set; }

        public string HoTenKhachHang { get; set; } = null!;

        public string? VoucherId { get; set; }   // có thể null/empty

        public List<CreateOrderItemModel> Items { get; set; } = new();
    }
}
