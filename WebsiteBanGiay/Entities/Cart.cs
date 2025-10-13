using System;
using System.Collections.Generic;

namespace WebsiteBanGiay.Entities;

public partial class Cart
{
    public int Stt { get; set; }

    public string TenKhachHang { get; set; } = null!;

    public string ProductId { get; set; } = null!;

    public string TenSanPham { get; set; } = null!;

    public string AnhSanPham { get; set; } = null!;

    public string Size { get; set; } = null!;

    public int SoLuong { get; set; }

    public double Price { get; set; }

    public int CustomerId { get; set; }

    public DateTime CreatedAt { get; set; }  // thời điểm thêm vào giỏ

    public DateTime? LastCheckedAt { get; set; }     // lần cuối kiểm tra lại giá

    public bool IsPriceStale { get; set; }           // cờ: giá lỗi thời?

    public double? OriginalPrice { get; set; }       // lưu giá cũ (nếu cần hiển thị)

    public virtual ProductList Product { get; set; } = null!;

    public virtual AccountList Customer { get; set; } = null!;
}
