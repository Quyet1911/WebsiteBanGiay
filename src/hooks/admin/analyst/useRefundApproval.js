import { useState } from "react";
import refundAdminApi from "@apis/admin/analyst/refundAdminApi";

export const useRefundApproval = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const callAndParse = async (apiCall) => {
        setLoading(true);
        setError(null);

        try {
            const res = await apiCall();
            let data = res?.data;

            // Backend để text/plain => có thể là string JSON
            if (typeof data === "string") {
                try {
                    data = JSON.parse(data);
                } catch {
                    // kệ, để nguyên nếu không parse được
                }
            }

            if (data && data.success === false) {
                throw new Error(data.message || "Thao tác hoàn trả thất bại.");
            }

            return data;
        } catch (err) {
            setError(err);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const approveRefund = (orderId) =>
        callAndParse(() => refundAdminApi.approve(orderId));

    const rejectRefund = (orderId) =>
        callAndParse(() => refundAdminApi.reject(orderId));

    return { approveRefund, rejectRefund, loading, error };
};
