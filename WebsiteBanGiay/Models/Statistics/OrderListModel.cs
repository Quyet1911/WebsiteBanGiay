namespace WebsiteBanGiay.Models.Statistics
{
    public class OrderListModel
    {
        public string MaDonHang { get; set; }
        public int IdKhachHang { get; set; }
        public string HoTenKhachHang { get; set; } = null!;
        public DateTime NgayTaoDon { get; set; }
        public string TrangThaiDonHang { get; set; } = null!;
        public int TongTien { get; set; }
    }
}
