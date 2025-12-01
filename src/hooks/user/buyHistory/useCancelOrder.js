import { useState } from "react";
import cancelOrderApi from "@apis/user/buyHistory/cancelOrderApi";

export const useCancelOrder = (onSuccess) => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const cancelOrder = async (orderId) => {
        if (!orderId) return;

        try {
            setLoading(true);
            setError(null);

            const res = await cancelOrderApi.cancelOrder(orderId);

            if (onSuccess) onSuccess(res.data);
            return res.data;
        } catch (err) {
            console.error("Lỗi hủy đơn hàng:", err);
            setError(err);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return { cancelOrder, loading, error };
};

export default useCancelOrder;
