namespace WebsiteBanGiay.Models.Statistics
{
    public class OrderCountStatisticsModel
    {
        public int TotalOrders { get; set; }              // Tổng số đơn hàng
        public int PendingOrders { get; set; }            // Số đơn chờ xác nhận
        public int CompletedOrders { get; set; }          // Số đơn đã hoàn thành
        public int CancelledOrders { get; set; }          // Số đơn đã hủy
        public int TotalRevenue { get; set; }             // Tổng doanh thu (chỉ từ đơn hoàn thành)
    }
}
