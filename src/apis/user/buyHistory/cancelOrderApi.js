import axiosClient from "@apis/axiosClient";

const cancelOrderApi = {
    cancelOrder: (orderId) => {
        const url = import.meta.env.VITE_API_CANCEL_ORDER; 
        return axiosClient.delete(`${url}/${orderId}`);
    },
};

export default cancelOrderApi;
