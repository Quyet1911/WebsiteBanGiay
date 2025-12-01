import { useState } from "react";
import userRefundApi from "@apis/user/buyHistory/userRefundApi";

export const useRequestRefund = (onSuccess) => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const requestRefund = async (maDonHang, refundReason) => {
        setLoading(true);
        setError(null);

        try {
            const res = await userRefundApi.requestRefund(maDonHang, refundReason);

            let data = res?.data;
            if (typeof data === "string") {
                try {
                    data = JSON.parse(data);
                } catch {
                    // kệ, coi như không parse được
                }
            }

            if (data && data.success === false) {
                const errMsg = data.message || "Yêu cầu hoàn trả thất bại.";
                throw new Error(errMsg);
            }

            if (onSuccess) {
                onSuccess(data);
            }

            return data;
        } catch (err) {
            setError(err);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return { requestRefund, loading, error };
};
