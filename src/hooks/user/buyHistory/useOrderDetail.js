// @hooks/user/useOrderDetail.js
import { useEffect, useState } from "react";
import orderDetailApi from "@apis/user/buyHistory/orderDetailApi";

export const useOrderDetail = (orderId, open = false) => {
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchOrderDetail = async () => {
        if (!orderId || !open) return;

        try {
            setLoading(true);
            setError(null);
            const res = await orderDetailApi.getOrderDetail(orderId);
            setOrder(res.data || null);
        } catch (err) {
            console.error("Lỗi load chi tiết đơn hàng:", err);
            setError(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrderDetail();
    }, [orderId, open]);

    return { order, loading, error, refetch: fetchOrderDetail };
};

export default useOrderDetail;
