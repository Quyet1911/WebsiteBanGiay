namespace WebsiteBanGiay.Models.Statistics
{
    public class StatisticOrderDetailModel
    {
        public string MaDonHang { get; set; }
        public int IdKhachHang { get; set; }
        public string HoTenKhachHang { get; set; } = null!;
        public string? SoDienThoai { get; set; }
        public string? Address { get; set; }
        public DateTime NgayTaoDon { get; set; }
        public string TrangThaiDonHang { get; set; } = default!;
        public int TongTien { get; set; }
        public List<StatisticOrderItemModel> Items { get; set; } = new();
        public List<StatisticOrderVoucherModel> Vouchers { get; set; } = new();
    }
}
