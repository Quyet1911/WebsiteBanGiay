using WebsiteBanGiay.Entities;

namespace WebsiteBanGiay.Model
{
    public class AccountModel
    {
        public int Id { get; set; }

        public string Email { get; set; } = null!;

        public string SoDienThoai { get; set; } = null!;

        public string TenTaiKhoan { get; set; } = null!;

        public string? GioiTinh { get; set; }

        public DateOnly? NgaySinh { get; set; }

        public string Anh { get; set; } = null!;

        public string LoaiTaiKhoan { get; set; } = null!;

        public DateTime CreatedAt { get; set; }

        public DateTime UpdatedAt { get; set; }

        public virtual ICollection<OrderList> OrderLists { get; set; } = new List<OrderList>();
    }
}
