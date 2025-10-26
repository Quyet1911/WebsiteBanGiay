namespace WebsiteBanGiay.Models.Statistics
{
    public class StatisticOrdersDashboardModel
    {
        public int TotalCompletedOrders { get; set; }
        public int TotalRevenue { get; set; }
        public int TotalAllOrders { get; set; }
        public double CompletionRate { get; set; }
        public double AverageOrderValue { get; set; }
        public DateTime? FromDate { get; set; }
        public DateTime? ToDate { get; set; }
        public List<StatisticOrderStatusModel> StatusStatistics { get; set; } = new();
        public List<TopCustomerModel> TopCustomers { get; set; } = new();
        public List<StatisticMonthlyOrderModel> MonthlyStatistics { get; set; } = new();
    }
}
