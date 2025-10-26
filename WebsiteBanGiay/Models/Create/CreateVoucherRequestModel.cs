namespace WebsiteBanGiay.Models.Create
{
    public class CreateVoucherRequestModel
    {
        public string VoucherId { get; set; } = null!;
        public string TypeVoucher { get; set; } = null!; // "percent" hoặc "amount"
        public decimal ValueVoucher { get; set; }
        public string DescriptionVoucher { get; set; } = null!;
        public int SoLuong { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public bool IsActive { get; set; } = true;
    }
}
