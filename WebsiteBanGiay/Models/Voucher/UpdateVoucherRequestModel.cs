namespace WebsiteBanGiay.Models.Voucher
{
    public class UpdateVoucherRequestModel
    {
        public string TypeVoucher { get; set; } = null!;
        public decimal ValueVoucher { get; set; }
        public string DescriptionVoucher { get; set; } = null!;
        public int SoLuong { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public bool IsActive { get; set; }
    }
}
