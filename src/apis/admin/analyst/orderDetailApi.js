import axiosClient from "@apis/axiosClient";

const orderDetailApi = {
    getDetail: (id) => {
        return axiosClient.get(`${import.meta.env.VITE_API_ORDER_DETAIL}/${id}`)
    }
};

export default orderDetailApi;