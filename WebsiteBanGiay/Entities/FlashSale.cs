using System;

namespace WebsiteBanGiay.Entities
{
    public partial class FlashSale
    {
        public int Id { get; set; }

        public string ProductId { get; set; } = null!;

        public double FlashSalePrice { get; set; }

        public DateTime StartTime { get; set; }

        public DateTime EndTime { get; set; }

        public DateTime CreatedAt { get; set; }

        // Navigation property
        public virtual ProductList Product { get; set; } = null!;
    }
}
