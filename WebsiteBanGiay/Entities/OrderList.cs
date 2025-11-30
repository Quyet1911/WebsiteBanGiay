using System;
using System.Collections.Generic;

namespace WebsiteBanGiay.Entities;

public partial class OrderList
{
    public string MaDonHang { get; set; }

    public int IdKhachHang { get; set; }

    public string HoTenKhachHang { get; set; } = null!;

    public DateTime NgayTaoDon { get; set; }

    public string TrangThaiDonHang { get; set; } = null!;

    public int TongTien { get; set; }

    public string? RefundReason { get; set; }  // Lý do hoàn trả (nullable)

    public virtual AccountList IdKhachHangNavigation { get; set; } = null!;

    public virtual ICollection<PurchaseList> PurchaseLists { get; set; } = new List<PurchaseList>();

    public virtual ICollection<OrderVoucher> OrderVouchers { get; } = new List<OrderVoucher>();

}
