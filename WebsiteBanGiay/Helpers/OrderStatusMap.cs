using WebsiteBanGiay.Enums;

namespace WebsiteBanGiay.Helpers
{
    public static class OrderStatusMap
    {
        private static readonly IReadOnlyDictionary<OrderStatusCode, string> _labels = new Dictionary<OrderStatusCode, string>
        {
            [OrderStatusCode.Pending] = "Chờ xác nhận",
            [OrderStatusCode.Confirmed] = "Xác nhận",
            [OrderStatusCode.Processing] = "Đang xử lý",
            [OrderStatusCode.Shipping] = "Đang giao hàng",
            [OrderStatusCode.Delivered] = "Đã giao hàng",
            [OrderStatusCode.Completed] = "Hoàn tất",
            [OrderStatusCode.PendingRefund] = "Chờ xác nhận hoàn trả",
            [OrderStatusCode.Refund] = "Hoàn trả",
            [OrderStatusCode.Refunded] = "Đã hoàn trả",
            [OrderStatusCode.Unpaid] = "Chưa thanh toán",
            [OrderStatusCode.Paid] = "Đã thanh toán",
            [OrderStatusCode.Cancelled] = "Đã hủy"
        };

        public static string ToLabel(this OrderStatusCode code) => _labels[code];

        public static bool TryParseCode(string? option, out OrderStatusCode code)
            => Enum.TryParse(option, ignoreCase: true, out code);

        public static string[] AllLabels() => _labels.Values.ToArray();

        public static IEnumerable<(string code, string label)> Options()
            => Enum.GetValues(typeof(OrderStatusCode))
                   .Cast<OrderStatusCode>()
                   .Select(c => (c.ToString().ToLowerInvariant(), c.ToLabel()));
    }
}
