import { useState } from "react";
import statusActionsApi from "@apis/admin/analyst/statusActionsApi";

export const useStatusAction = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // --- Xác nhận đơn hàng ---
    const confirmOrder = async (orderId, onSuccess) => {
        setLoading(true);
        setError(null);
        try {
            const response = await statusActionsApi.confirm(orderId)
            if (onSuccess) onSuccess(response);
            return response;
        } catch (err) {
            setError(err.response?.data?.message || "Lỗi khi xác nhận đơn hàng");
            console.error("Lỗi confirmOrder:", err);
        } finally {
            setLoading(false);
        }
    };

    // --- Giao hàng (chuyển sang 'Đang giao hàng') ---
    const shipOrder = async (orderId, onSuccess) => {
        setLoading(true);
        setError(null);
        try {
            const response = await statusActionsApi.ship(orderId);
            if (onSuccess) onSuccess(response);
            return response;
        } catch (err) {
            setError(err.response?.data?.message || "Lỗi khi chuyển sang giao hàng");
            console.error("Lỗi shipOrder:", err);
        } finally {
            setLoading(false);
        }
    };

    return {
        confirmOrder,
        shipOrder,
        loading,
        error
    };
};
