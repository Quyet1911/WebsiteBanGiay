import axiosClient from "@apis/axiosClient";

const orderDetailApi = {
    getOrderDetail: (id) => {
        const url = import.meta.env.VITE_API_ORDER_DETAIL_USER;
        return axiosClient.get(`${url}/${id}`);
    },
};

export default orderDetailApi;
