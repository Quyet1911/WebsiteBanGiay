// @components/user/OrderDetailModal.jsx
import React from "react";
import { useOrderDetail } from "@hooks/user/buyHistory/useOrderDetail";
import './OrderDetailModal.css';
import { BASE_URL } from "@constants/apiEndpoints";

const formatDate = (value) => {
    if (!value) return "";
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return value;
    return d.toLocaleDateString("vi-VN");
};

const formatCurrency = (value) => {
    if (value == null) return "";
    return Number(value).toLocaleString("vi-VN", {
        style: "currency",
        currency: "VND",
    });
};

const getImageUrl = (imgUrl) => {
    if (!imgUrl) return '';

    if (imgUrl.startsWith('http')) return imgUrl;

    if (imgUrl instanceof File || imgUrl instanceof Blob) {
        return URL.createObjectURL(imgUrl);
    }

    const cleanBase = BASE_URL.replace(/\/+$/, '');
    const cleanPath = imgUrl.replace(/^\/+/, '');

    return `${cleanBase}/${cleanPath}`;
};

function OrderDetailModal({ orderId, open, onClose }) {
    const { order, loading, error } = useOrderDetail(orderId, open);

    if (!open) return null;

    const createdAt = order?.ngayTaoDon || order?.NgayTaoDon;
    const status =
        order?.trangThaiDonHang || order?.TrangThaiDonHang || "Chờ xác nhận";
    const totalAmount = order?.tongTien || order?.TongTien;
    const items = order?.items || order?.Items || [];

    return (
        <div className="order-modal-backdrop">
            <div className="order-modal">
                <div className="order-modal-header">
                    <h5>Chi tiết đơn hàng {orderId}</h5>
                </div>

                <div className="order-modal-body">
                    {loading && <div>Đang tải chi tiết đơn...</div>}
                    {error && (
                        <div className="text-danger">
                            Lỗi tải chi tiết đơn hàng. Vui lòng thử lại.
                        </div>
                    )}

                    {!loading && !error && items.length === 0 && (
                        <div>Không tìm thấy sản phẩm trong đơn hàng.</div>
                    )}

                    {!loading &&
                        !error &&
                        items.map((item, idx) => {
                            const name = item.productName || item.ProductName;
                            const price = item.unitPrice || item.UnitPrice;
                            const quantity = item.quantity || item.Quantity;
                            const size = item.size || item.Size;
                            const image = item.image || item.Image;

                            return (
                                <div
                                    key={idx}
                                    className="order-detail-card d-flex mb-3 shadow-sm rounded bg-white"
                                >
                                    <div className="order-detail-info flex-grow-1 p-3">
                                        <p>
                                            <strong>Tên sản phẩm:&nbsp;</strong>
                                            {name}
                                        </p>
                                        <p>
                                            <strong>Giá sản phẩm:&nbsp;</strong>
                                            {formatCurrency(price)}
                                        </p>
                                        <p>
                                            <strong>Số lượng:&nbsp;</strong>
                                            {quantity}
                                        </p>
                                        <p>
                                            <strong>Kích cỡ:&nbsp;</strong>
                                            {size}
                                        </p>
                                        <p>
                                            <strong>Thời gian đặt hàng:&nbsp;</strong>
                                            {formatDate(createdAt)}
                                        </p>
                                        <p>
                                            <strong>Trạng thái:&nbsp;</strong>
                                            {status}
                                        </p>
                                    </div>
                                    <div className="order-detail-image-wrapper d-flex align-items-center justify-content-center px-4 bg-light">
                                        {image && (
                                            <img
                                                src={getImageUrl(image)}
                                                alt={name}
                                                className="order-detail-image"
                                            />
                                        )}
                                    </div>
                                </div>
                            );
                        })}

                    {!loading && !error && items.length > 0 && (
                        <div className="mt-3 fw-semibold">
                            Tổng tiền đơn hàng: {formatCurrency(totalAmount)}
                        </div>
                    )}
                </div>

                <div className="order-modal-footer text-end mt-3">
                    <button type="button" className="btn btn-outline-dark" onClick={onClose}>
                        Đóng
                    </button>
                </div>
            </div>
        </div>
    );
}

export default OrderDetailModal;
