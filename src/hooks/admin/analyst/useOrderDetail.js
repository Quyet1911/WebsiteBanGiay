import { useState } from 'react';
import orderDetailApi from '@apis/admin/analyst/orderDetailApi';
import { toast } from 'react-toastify';

const useOrderDetail = () => {
    const [orderDetail, setOrderDetail] = useState(null);
    const [loadingDetail, setLoadingDetail] = useState(false);

    const getOrderDetail = async (id) => {
        setLoadingDetail(true);
        try {
            const response = await orderDetailApi.getDetail(id);
            setOrderDetail(response?.data ?? response);
        } catch (error) {
            console.error('Failed to fetch order detail:', error);
            toast.error('Không thể tải thông tin chi tiết đơn hàng.');
        } finally {
            setLoadingDetail(false);
        }
    };

    const clearOrderDetail = () => {
        setOrderDetail(null);
    };

    return {
        orderDetail,
        loadingDetail,
        getOrderDetail,
        clearOrderDetail
    };
};

export default useOrderDetail;
