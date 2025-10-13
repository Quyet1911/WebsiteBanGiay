namespace WebsiteBanGiay.Models
{
    public class CheckoutRequestModel
    {
        public int CustomerId { get; set; }
        public List<string> ProductIds { get; set; } = new();
        public string? DiscountCode { get; set; }  // Mã giảm giá (nếu có)
    }
}
