using WebsiteBanGiay.Entities;

namespace WebsiteBanGiay.Models
{
    public class ProductModel
    {
        public string ProductId { get; set; } = null!;

        public string ProductName { get; set; } = null!;

        public double Price { get; set; }

        public string Sale { get; set; } = null!;

        public string Image { get; set; } = null!;

        public string Detail { get; set; } = null!;

        public int QuantitySell { get; set; }

        public string ProductKind { get; set; } = null!;

        public DateTime CreatedAt { get; set; }

        public DateTime UpdatedAt { get; set; }

        public virtual ICollection<Cart> Carts { get; set; } = new List<Cart>();

        public virtual ICollection<Size> Sizes { get; set; } = new List<Size>();
    }
}
