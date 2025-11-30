import axiosClient from "@apis/axiosClient";

const statisticOrdersApi = {
    getAll: () => axiosClient.get(import.meta.env.VITE_API_TOTAL_ORDERS)
};

export default statisticOrdersApi;