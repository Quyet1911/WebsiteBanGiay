using System;
using System.Collections.Generic;

namespace WebsiteBanGiay.Entities;

public partial class FavoriteProduct
{
    public int Id { get; set; }

    public int UserId { get; set; }

    public string ProductId { get; set; } = null!;

    public DateTime? CreatedAt { get; set; }

    public virtual AccountList User { get; set; } = null!;

    public virtual ProductList Product { get; set; } = null!;
}
