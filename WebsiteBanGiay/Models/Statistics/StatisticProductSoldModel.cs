namespace WebsiteBanGiay.Models.Statistics
{
    public class StatisticProductSoldModel
    {
        public string ProductId { get; set; }
        public string ProductName { get; set; }
        public int TotalQuantitySold { get; set; }
        public int TotalInventory { get; set; }
        public List<StatisticsSizeModel> Sizes { get; set; }
    }
}
