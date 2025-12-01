import { useEffect, useState } from 'react';
import buyHistoryApi from '@apis/user/buyHistory/buyHistoryApi';

export const useBuyHistory = (status = "") => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchOrders = async () => {
        try {
            setLoading(true);
            const res = await buyHistoryApi.getOrders(status);
            const data = res.data;

            setOrders(data.orders || []);
        } catch (err) {
            console.error("Lỗi load lịch sử đơn hàng:", err);
            setError(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, [status]);

    return { orders, loading, error, refetch: fetchOrders };
};

