namespace WebsiteBanGiay.Models
{
    public class RepricedItemsModel
    {
        public string ProductId { get; set; } = null!;
        public string? Size { get; set; }
        public decimal OldPrice { get; set; }
        public decimal NewPrice { get; set; }
    }
}
