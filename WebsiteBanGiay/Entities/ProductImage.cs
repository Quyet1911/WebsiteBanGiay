namespace WebsiteBanGiay.Entities
{
    public class ProductImage
    {
        public int Id { get; set; }
        public string ProductId { get; set; } = null!;
        public string ImageUrl { get; set; } = null!;
        public bool IsPrimary { get; set; } // Ảnh chính
        public int DisplayOrder { get; set; } // Thứ tự hiển thị
        public DateTime CreatedAt { get; set; }
        public virtual ProductList Product { get; set; } = null!;
    }
}
