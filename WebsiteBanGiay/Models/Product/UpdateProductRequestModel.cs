namespace WebsiteBanGiay.Models.Product
{
    public class UpdateProductRequestModel
    {
        public string ProductId { get; set; } = null!;
        public string ProductName { get; set; } = null!;
        public double Price { get; set; }
        public string Sale { get; set; } = null!;
        public string Detail { get; set; } = null!;
        public string ProductKind { get; set; } = null!;
        public List<string> ImageUrls { get; set; } = new();
        public List<SizeDto> Sizes { get; set; } = new();
    }
}
