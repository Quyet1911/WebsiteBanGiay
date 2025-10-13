namespace WebsiteBanGiay.Models.Voucher
{
    public class UserAvailableVoucherModel
    {
        public string VoucherId { get; set; } = null!;
        public string TypeVoucher { get; set; } = null!;   // "percent" | "amount"
        public decimal ValueVoucher { get; set; }
        public string DescriptionVoucher { get; set; } = null!;
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public int SoLuong { get; set; }                   // số lượng còn lại
    }
}
