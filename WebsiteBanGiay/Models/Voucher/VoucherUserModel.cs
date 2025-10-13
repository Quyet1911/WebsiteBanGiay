namespace WebsiteBanGiay.Models.Voucher
{
    public class VoucherUserModel
    {
        public string VoucherId { get; set; } = null!;
        public int Status { get; set; }

        public string TypeVoucher { get; set; } = null!;
        public decimal ValueVoucher { get; set; }
        public string DescriptionVoucher { get; set; } = null!;
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public bool IsActive { get; set; }
        public int SoLuong { get; set; }
    }
}
