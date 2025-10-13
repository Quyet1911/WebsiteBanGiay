using System;
using System.Collections.Generic;

namespace WebsiteBanGiay.Entities;

public partial class VoucherUser
{
    public string VoucherId { get; set; } = null!;

    public int CustomerId { get; set; }

    public int Status { get; set; }

    public virtual VoucherList Voucher { get; set; } = null!;

    public virtual AccountList Account { get; set; } = null!;
}
