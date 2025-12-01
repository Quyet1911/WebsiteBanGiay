// src/hooks/admin/analyst/useRefundReasonByOrder.js
import { useEffect, useState } from "react";
import refundReasonApi from "@apis/admin/analyst/refundReasonApi";

export const useRefundReasonByOrder = (orderId, open) => {
    const [reason, setReason] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!open || !orderId) return;

        let cancelled = false;

        const fetchReason = async () => {
            setLoading(true);
            setError(null);

            try {
                const res = await refundReasonApi.getReason(orderId);
                let data = res?.data;

                // backend có thể trả text/plain hoặc json, xử lý cả 2
                if (typeof data === "string") {
                    // nếu chỉ là chuỗi lý do => dùng luôn
                    if (!cancelled) setReason(data);
                } else if (data && typeof data === "object") {
                    // nếu trả object: { refundReason: "..." }
                    const r =
                        data.refundReason ||
                        data.reason ||
                        data.lyDoHoanTra ||
                        "Không có lý do hoàn trả.";
                    if (!cancelled) setReason(r);
                } else if (!cancelled) {
                    setReason("Không có lý do hoàn trả.");
                }
            } catch (err) {
                if (!cancelled) setError(err);
            } finally {
                if (!cancelled) setLoading(false);
            }
        };

        fetchReason();

        return () => {
            cancelled = true;
        };
    }, [orderId, open]);

    return { reason, loading, error };
};
