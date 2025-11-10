import axiosClient from "@apis/axiosClient";

const filterOrdersApi = {
    getOrdersByStatus: (params) => {
        return axiosClient.get(import.meta.env.VITE_API_ORDERS_BY_STATUS, { params });
    }
}

export default filterOrdersApi;