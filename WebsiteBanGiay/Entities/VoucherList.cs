using System;
using System.Collections.Generic;

namespace WebsiteBanGiay.Entities;

public partial class VoucherList
{
    public string VoucherId { get; set; }

    public string TypeVoucher { get; set; } = null!;          // "percent" hoặc "amount"

    public decimal ValueVoucher { get; set; }               // giá trị: % hoặc số tiền cố định

    public string DescriptionVoucher { get; set; } = null!;

    public DateTime StartDate { get; set; }          // thời gian bắt đầu áp dụng

    public DateTime EndDate { get; set; }            // thời gian hết hạn

    public int SoLuong { get; set; }                // số lượng voucher còn lại

    public bool IsActive { get; set; }               // bật/tắt voucher

    public virtual ICollection<VoucherUser> VouchersUser { get; } = new List<VoucherUser>();

    public virtual ICollection<OrderVoucher> OrderVouchers { get; } = new List<OrderVoucher>();

}
