namespace WebsiteBanGiay.Models.Statistics
{
    public class StatisticMonthlyOrderModel
    {
        public int Year { get; set; }
        public int Month { get; set; }
        public int TotalOrders { get; set; }
        public int TotalRevenue { get; set; }
    }
}
