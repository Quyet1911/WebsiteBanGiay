namespace WebsiteBanGiay.Models.Voucher
{
    public class SaveVoucherResponseModel
    {
        public bool Success { get; set; }

        public string Message { get; set; } = "";

        public int CustomerId { get; set; }

        public string VoucherId { get; set; }
    }
}
