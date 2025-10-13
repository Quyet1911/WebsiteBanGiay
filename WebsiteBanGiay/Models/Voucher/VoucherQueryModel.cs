namespace WebsiteBanGiay.Models.Voucher
{
    public class VoucherQueryModel
    {
        public string? Search { get; set; }
        public string? TypeVoucher { get; set; }    // "percent" | "amount"
        public bool? IsActive { get; set; }
        public DateTime? FromDate { get; set; }     // tùy chọn
        public DateTime? ToDate { get; set; }       // tùy chọn
        // Sort: startdate|enddate|soluong|used|voucherid
        public string? Sort { get; set; }
        public bool Desc { get; set; } = true;
        public int Page { get; set; } = 1;
        public int PageSize { get; set; } = 20;
    }
}
