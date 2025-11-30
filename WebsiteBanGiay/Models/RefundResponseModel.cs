namespace WebsiteBanGiay.Models
{
    public class RefundResponseModel
    {
        public bool Success { get; set; }
        public string Message { get; set; } = "";
        public string? MaDonHang { get; set; }
        public string? NewStatus { get; set; }
    }
}
