namespace WebsiteBanGiay.Models.Voucher
{
    public class SaveVoucherRequestModel
    {
        public string VoucherId { get; set; }
        public int CustomerId { get; set; }
        public int Status { get; set; }
    }
}
