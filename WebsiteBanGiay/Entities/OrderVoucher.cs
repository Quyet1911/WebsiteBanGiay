namespace WebsiteBanGiay.Entities
{
    public class OrderVoucher
    {
        public string MaDonHang {  get; set; }
        public string VoucherId { get; set; }
        public virtual OrderList Order { get; set; } = null!;
        public virtual VoucherList Voucher { get; set; } = null!;
    }
}
