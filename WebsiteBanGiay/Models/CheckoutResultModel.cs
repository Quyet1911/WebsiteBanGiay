namespace WebsiteBanGiay.Models
{
    public class CheckoutResultModel
    {
        public bool Success { get; set; }
        public string Message { get; set; } = "";
        public string? OrderId { get; set; }
        public decimal? Subtotal { get; set; }
        public decimal? Discount { get; set; }
        public decimal? Total { get; set; }
        public List<RepricedItemsModel>? RepricedItems { get; set; }
    }
}
