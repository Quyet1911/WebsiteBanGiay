using System;
using System.Collections.Generic;

namespace WebsiteBanGiay.Entities;

public partial class PurchaseList
{
    public int Stt { get; set; }

    public string TenKhachHang { get; set; } = null!;

    public string TenSanPham { get; set; } = null!;

    public string MaSanPham { get; set; } = null!;

    public string AnhSanPham { get; set; } = null!;

    public string Size { get; set; } = null!;

    public int SoLuong { get; set; }

    public double Price { get; set; }

    public string MaDonHang { get; set; } = null!;

    public DateTime ThoiGianMua { get; set; }

    public virtual OrderList MaDonHangNavigation { get; set; } = null!;
}
