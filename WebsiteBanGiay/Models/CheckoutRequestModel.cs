namespace WebsiteBanGiay.Models
{
    public class CheckoutRequestModel
    {
        public int CustomerId { get; set; }
        public List<int> CartItemIds { get; set; } = new();  // Danh sách Stt (ID của item trong giỏ hàng)
        public string? DiscountCode { get; set; }  // Mã giảm giá (nếu có)
    }
}
