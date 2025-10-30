namespace WebsiteBanGiay.Models.Statistics
{
    public class StatisticOrderVoucherModel
    {
        public string VoucherId { get; set; } = null!;
        public string TypeVoucher { get; set; } = null!;
        public decimal ValueVoucher { get; set; }
        public string DescriptionVoucher { get; set; } = null!;
    }
}
