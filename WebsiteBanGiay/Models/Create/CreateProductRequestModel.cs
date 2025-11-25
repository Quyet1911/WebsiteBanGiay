using WebsiteBanGiay.Models.Product;

namespace WebsiteBanGiay.Models.Create
{
    public class CreateProductRequestModel
    {
        public string ProductId { get; set; }
        public string ProductName { get; set; } = null!;
        public double Price { get; set; }
        public string Sale { get; set; } = null!;
        public string Detail { get; set; } = null!;
        public string ProductKind { get; set; } = null!;
        public List<string> ImageUrls { get; set; } = new(); // Danh sách đường dẫn ảnh
        public List<SizeDto> Sizes { get; set; } = new(); // Danh sách size
    }
}
