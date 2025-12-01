import axiosClient from "@apis/axiosClient";

const refundReasonApi = {
    getReason: (orderId) => {
        const baseUrl = import.meta.env.VITE_API_REFUND_ADMIN;

        return axiosClient.get(`${baseUrl}/${orderId}/reason`);
    },
};

export default refundReasonApi;
