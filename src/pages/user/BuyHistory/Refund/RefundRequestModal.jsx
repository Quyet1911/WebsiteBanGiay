import React, { useState } from "react";
import { useRefundReasons } from "@hooks/user/buyHistory/useRefundReasons";
import { useRequestRefund } from "@hooks/user/buyHistory/useRequestRefund";
import "./RefundRequestModal.css";

function RefundRequestModal({ open, onClose, order, onSuccess }) {
    const [selectedReason, setSelectedReason] = useState("");

    const { reasons, loading: reasonsLoading, error: reasonsError } =
        useRefundReasons(open);

    const { requestRefund, loading: submitLoading } =
        useRequestRefund(onSuccess);

    if (!open || !order) return null;

    const orderId =
        order.maDonHang || order.MaDonHang || order.orderId || order.id;

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!selectedReason) {
            alert("Vui lòng chọn một lý do hoàn trả.");
            return;
        }

        try {
            const result = await requestRefund(orderId, selectedReason);
            const msg =
                result?.message || "Gửi yêu cầu hoàn trả thành công.";
            alert(msg);
            onClose();
        } catch (err) {
            alert(
                err?.success ||
                "Không thể gửi yêu cầu hoàn trả. Vui lòng thử lại."
            );
        }
    };

    return (
        <div className="refund-modal-backdrop">
            <div className="refund-modal">
                <div className="refund-modal-header">
                    <h5>Yêu cầu hoàn trả</h5>
                    <button
                        type="button"
                        className="btn-close"
                        onClick={onClose}
                        aria-label="Close"
                    >
                        ×
                    </button>
                </div>

                <div className="refund-modal-body">
                    <p>
                        Mã đơn hàng: <strong>{orderId}</strong>
                    </p>

                    {reasonsLoading && <p>Đang tải danh sách lý do...</p>}

                    {reasonsError && (
                        <p className="text-danger">
                            Không tải được danh sách lý do. Vui lòng thử lại sau.
                        </p>
                    )}

                    {!reasonsLoading && !reasonsError && (
                        <div className="refund-reasons-list">
                            {reasons.length === 0 && (
                                <p>Hiện chưa có lý do hoàn trả nào.</p>
                            )}

                            {reasons.map((reason, index) => {
                                const isActive = selectedReason === reason;

                                return (
                                    <button
                                        key={index}
                                        type="button"
                                        className={
                                            "refund-reason-btn btn w-100 text-start mb-2 " +
                                            (isActive
                                                ? "refund-reason-btn-active"
                                                : "btn-outline-secondary")
                                        }
                                        onClick={() => setSelectedReason(reason)}
                                    >
                                        {reason}
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </div>

                <div className="refund-modal-footer">
                    <button
                        type="button"
                        className="btn btn-secondary me-2"
                        onClick={onClose}
                        disabled={submitLoading}
                    >
                        Đóng
                    </button>
                    <button
                        type="button"
                        className="btn btn-primary"
                        onClick={handleSubmit}
                        disabled={submitLoading}
                    >
                        {submitLoading ? "Đang gửi..." : "Gửi yêu cầu"}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default RefundRequestModal;
