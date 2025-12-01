import axiosClient from "@apis/axiosClient";

const totalCompleteOrdersApi = {
    getAll: () => axiosClient.get(import.meta.env.VITE_API_TOTAL_ORDERS)
};

export default totalCompleteOrdersApi;