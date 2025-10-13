namespace WebsiteBanGiay.Models
{
    public class OrderResponseModel
    {
        public bool Success { get; set; }
        public string Message { get; set; } = "";
        public string MaDonHang { get; set; } = "";
        public int TongTien { get; set; }
        public int SoMatHang { get; set; }
        public DateTime NgayTaoDon { get; set; }
    }
}
