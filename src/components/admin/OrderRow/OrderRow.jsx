import { TbCurrencyDong } from "@icons/index";

const OrderRow = ({
    order,
    toDash,
    formatDate,
    formatCurrency,
    renderStatusBadge,
    confirmOrder,
    shipOrder,
    refetchOrders,
    actionLoading,
    onViewDetail,
    onShowRefundReason,    // NEW
    onApproveRefund,       // NEW
    onRejectRefund,        // NEW
}) => {
    const orderId = order.maDonHang || order.orderId || order.idDonHang;

    const handleConfirm = async () => {
        await confirmOrder(orderId, () => {
            refetchOrders();
        });
    };

    const handleShip = async () => {
        await shipOrder(orderId, () => {
            refetchOrders();
        });
    };

    const handleViewDetailClick = () => {
        if (onViewDetail) onViewDetail(orderId);
    };

    const handleRefundReasonClick = () => {
        if (onShowRefundReason) onShowRefundReason(order);
    };

    const handleApproveClick = () => {
        if (onApproveRefund) onApproveRefund(order);
    };

    const handleRejectClick = () => {
        if (onRejectRefund) onRejectRefund(order);
    };

    const isPending = order.trangThaiDonHang === "Chờ xác nhận";
    const isConfirmed = order.trangThaiDonHang === "Xác nhận";
    const isWaitingRefundConfirm =
        order.trangThaiDonHang === "Chờ xác nhận hoàn trả";

    return (
        <tr>
            <td className="fw-bold">{toDash(order.maDonHang)}</td>
            <td>{toDash(order.hoTenKhachHang)}</td>
            <td>{formatDate(order.ngayTaoDon)}</td>
            <td className="fw-bold">
                {formatCurrency(order.tongTien)}<TbCurrencyDong />
            </td>
            <td>{renderStatusBadge(order.trangThaiDonHang)}</td>

            <td className="d-flex justify-content-center flex-wrap">
                {/* Trạng thái đơn thường */}
                {isPending && (
                    <button
                        className="btn btn-sm btn-success me-2 mb-1"
                        disabled={actionLoading}
                        onClick={handleConfirm}
                    >
                        {actionLoading ? "Đang xử lý..." : "Xác nhận"}
                    </button>
                )}

                {isConfirmed && (
                    <button
                        className="btn btn-sm btn-primary me-2 mb-1"
                        disabled={actionLoading}
                        onClick={handleShip}
                    >
                        {actionLoading ? "Đang xử lý..." : "Giao hàng"}
                    </button>
                )}

                {/* Trạng thái Chờ xác nhận hoàn trả */}
                {isWaitingRefundConfirm && (
                    <>
                        <button
                            className="btn btn-sm btn-success me-2 mb-1"
                            disabled={actionLoading}
                            onClick={handleApproveClick}
                        >
                            {actionLoading ? "Đang xử lý..." : "Chấp nhận"}
                        </button>
                        
                        <button
                            className="btn btn-sm btn-warning text-white me-2 mb-1"
                            onClick={handleRefundReasonClick}
                        >
                            Lý do hoàn trả
                        </button>

                        <button
                            className="btn btn-sm btn-danger me-2 mb-1"
                            disabled={actionLoading}
                            onClick={handleRejectClick}
                        >
                            {actionLoading ? "Đang xử lý..." : "Từ chối"}
                        </button>
                    </>
                )}

                {/* Nút Chi tiết luôn hiển thị */}
                <button
                    className="btn btn-sm btn-outline-secondary mb-1"
                    onClick={handleViewDetailClick}
                >
                    Chi tiết
                </button>
            </td>
        </tr>
    );
};

export default OrderRow;
