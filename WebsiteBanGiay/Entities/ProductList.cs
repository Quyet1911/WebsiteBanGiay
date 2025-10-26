using System;
using System.Collections.Generic;

namespace WebsiteBanGiay.Entities;

public partial class ProductList
{
    public string ProductId { get; set; }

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

    public virtual ICollection<FavoriteProduct> FavoriteProducts { get; set; } = new List<FavoriteProduct>();

    public virtual ICollection<ProductImage> ProductImages { get; set; } = new List<ProductImage>();

}
