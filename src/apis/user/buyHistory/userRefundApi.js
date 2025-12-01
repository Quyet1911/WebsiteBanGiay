import axiosClient from "@apis/axiosClient";

const userRefundApi = {
    requestRefund: (maDonHang, refundReason) => {
        const url = import.meta.env.VITE_API_REFUND_REQUEST;

        return axiosClient.post(url, {
            maDonHang,
            refundReason,
        });
    },
};

export default userRefundApi;
