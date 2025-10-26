namespace WebsiteBanGiay.Models.Statistics
{
    public class StatisticOrderStatusModel
    {
        public string StatusCode { get; set; } = null!;      // "paid", "delivered", "completed"
        public string StatusLabel { get; set; } = null!;     // "Đã thanh toán", "Đã giao hàng"
        public int TotalOrders { get; set; }
        public int TotalRevenue { get; set; }
    }
}
