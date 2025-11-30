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
    onViewDetail,              // ⬅️ thêm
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

    const isPending = order.trangThaiDonHang === "Chờ xác nhận";
    const isConfirmed = order.trangThaiDonHang === "Xác nhận";

    return (
        <tr>
            <td className="fw-bold">{toDash(order.maDonHang)}</td>
            <td>{toDash(order.hoTenKhachHang)}</td>
            <td>{formatDate(order.ngayTaoDon)}</td>
            <td className="fw-bold">
                {formatCurrency(order.tongTien)} <TbCurrencyDong />
            </td>
            <td>{renderStatusBadge(order.trangThaiDonHang)}</td>

            <td className="d-flex justify-content-center">
                {/* Các nút trạng thái */}
                {isPending && (
                    <button
                        className="btn btn-sm btn-success me-2"
                        disabled={actionLoading}
                        onClick={handleConfirm}
                    >
                        {actionLoading ? "Đang xử lý..." : "Xác nhận"}
                    </button>
                )}

                {isConfirmed && (
                    <button
                        className="btn btn-sm btn-primary me-2"
                        disabled={actionLoading}
                        onClick={handleShip}
                    >
                        {actionLoading ? "Đang xử lý..." : "Giao hàng"}
                    </button>
                )}

                {/* Nút xem chi tiết */}
                <button
                    className="btn btn-sm btn-outline-secondary"
                    onClick={handleViewDetailClick}
                >
                    Chi tiết
                </button>

                {!isPending && !isConfirmed && (
                    <span className="text-muted ms-2"> </span>
                )}
            </td>
        </tr>
    );
};


export default OrderRow;
