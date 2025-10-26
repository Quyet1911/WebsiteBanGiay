namespace WebsiteBanGiay.Models.Statistics
{
    public class TopCustomerModel
    {
        public int CustomerId { get; set; }
        public string CustomerName { get; set; } = null!;
        public int TotalOrders { get; set; }
        public int TotalSpent { get; set; }
    }
}
