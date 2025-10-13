using System;
using System.Collections.Generic;

namespace WebsiteBanGiay.Entities;

public partial class Size
{
    public int Stt { get; set; }

    public string ProductId { get; set; } = null!;

    public string Sizes { get; set; } = null!;

    public int Inventory { get; set; }

    public int QuantitySell { get; set; }

    public virtual ProductList Product { get; set; } = null!;
}
