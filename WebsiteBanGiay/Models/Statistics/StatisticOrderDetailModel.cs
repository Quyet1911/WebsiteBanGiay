namespace WebsiteBanGiay.Models.Statistics
{
    public class StatisticOrderDetailModel
    {
        public string MaDonHang { get; set; }
        public DateTime NgayTaoDon { get; set; }
        public string TrangThaiDonHang { get; set; } = default!;
        public int TongTien { get; set; }
        public List<StatisticOrderItemModel> Items { get; set; } = new();
    }
}
