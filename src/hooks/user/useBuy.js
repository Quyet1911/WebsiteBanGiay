// @hooks/user/useBuy.js
import { useState } from "react";
import buyApi from "@apis/user/buyApi";
import { toast } from "react-toastify";

export const useBuy = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const buyOrder = async (orderData) => {
        setLoading(true);
        setError(null);
        try {
            const response = await buyApi.buy(orderData);
            const data = response.data;

            // Backend trả { success, message, orderId, ... }
            if (data && data.success === false) {
                const msg = data.message || data.Message || "Đặt hàng thất bại.";
                throw new Error(msg);
            }

            return { success: true, data };
        } catch (err) {
            const errorMessage =
                err.response?.data?.message ||
                err.response?.data?.Message ||
                err.message ||
                "Đặt hàng thất bại, vui lòng thử lại.";

            setError(errorMessage);
            toast.error(errorMessage);
            return { success: false, message: errorMessage };
        } finally {
            setLoading(false);
        }
    };

    return { buyOrder, loading, error };
};
