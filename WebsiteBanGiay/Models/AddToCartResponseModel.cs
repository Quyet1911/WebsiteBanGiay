namespace WebsiteBanGiay.Models
{
    public class AddToCartResponseModel
    {
        public bool Success { get; set; }
        public string Message { get; set; } = "";
        public int TotalItems { get; set; }
        public int CustomerId { get; set; }
    }
}
