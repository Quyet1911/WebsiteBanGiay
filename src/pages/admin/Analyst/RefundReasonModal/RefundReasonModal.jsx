import React from "react";
import { useRefundReasonByOrder } from "@hooks/admin/analyst/useRefundReasonByOrder";
import "./RefundReasonModal.css";

const RefundReasonModal = ({ open, onClose, order }) => {
    if (!open || !order) return null;

    const orderId =
        order.maDonHang || order.MaDonHang || order.orderId || order.id;

    const { reason, loading, error } = useRefundReasonByOrder(orderId, open);

    return (
        <div className="refund-reason-modal-backdrop">
            <div className="refund-reason-modal">
                <div className="refund-reason-modal-header">
                    <h5>Lý do hoàn trả</h5>
                </div>

                <div className="refund-reason-modal-body">
                    <p>
                        Mã đơn hàng: <strong>{orderId}</strong>
                    </p>

                    {loading && <p>Đang tải lý do hoàn trả...</p>}
                    {error && (
                        <p className="text-danger">
                            Không thể tải lý do hoàn trả. Vui lòng thử lại.
                        </p>
                    )}
                    {!loading && !error && (
                        <div className="refund-reason-content">{reason}</div>
                    )}
                </div>

                <div className="refund-reason-modal-footer">
                    <button type="button" className="btn btn-secondary" onClick={onClose}>
                        Đóng
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RefundReasonModal;
