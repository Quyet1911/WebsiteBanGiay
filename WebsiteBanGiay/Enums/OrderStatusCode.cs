namespace WebsiteBanGiay.Enums
{
    public enum OrderStatusCode
    {
        Pending,            // chờ xác nhận
        Confirmed,          // xác nhận
        Processing,         // đang xử lý
        Shipping,           // đang giao hàng
        Delivered,          // đã giao hàng
        Completed,          // hoàn tất
        PendingRefund,      // chờ xác nhận hoàn trả
        Refund,             // hoàn trả
        Refunded,           // đã hoàn trả
        Unpaid,             // chưa thanh toán
        Paid,               // đã thanh toán
        Cancelled           // đã hủy
    }
}
