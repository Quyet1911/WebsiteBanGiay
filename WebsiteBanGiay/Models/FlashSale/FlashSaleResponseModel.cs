namespace WebsiteBanGiay.Models.FlashSale
{
    public class FlashSaleResponseModel
    {
        public int Id { get; set; }
        public string ProductId { get; set; } = string.Empty;
        public string ProductName { get; set; } = string.Empty;
        public string ProductImage { get; set; } = string.Empty;
        public double OriginalPrice { get; set; }
        public double FlashSalePrice { get; set; }
        public double DiscountPercent { get; set; }
        public DateTime StartTime { get; set; }
        public DateTime EndTime { get; set; }
        public TimeSpan TimeRemaining { get; set; }
        public bool IsActive { get; set; }
    }
}
