// src/hooks/user/useBuy.js
import { useState } from 'react';
import buyApi from '@apis/user/buyApi';
import { toast } from 'react-toastify';

export const useBuy = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const buyOrder = async (orderData) => {
        setLoading(true);
        setError(null);
        try {
            const response = await buyApi.buy(orderData);
            return { success: true, data: response };
        } catch (err) {
            const errorMessage = err.response?.data?.message || "Đặt hàng thất bại, vui lòng thử lại.";
            setError(errorMessage);
            toast.error(errorMessage);
            return { success: false, message: errorMessage };
        } finally {
            setLoading(false);
        }
    };

    return { buyOrder, loading, error };
};