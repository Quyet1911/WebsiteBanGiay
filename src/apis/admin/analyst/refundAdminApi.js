import axiosClient from "@apis/axiosClient";

const refundAdminApi = {
    approve: (orderId) => {
        const baseUrl = import.meta.env.VITE_API_REFUND_ADMIN;
        return axiosClient.patch(`${baseUrl}/${orderId}/approve`);
    },

    reject: (orderId) => {
        const baseUrl = import.meta.env.VITE_API_REFUND_ADMIN;
        return axiosClient.patch(`${baseUrl}/${orderId}/reject`);
    },
};

export default refundAdminApi;
