import axiosClient from "@apis/axiosClient";

const totalOrdersApi = {
    getAll: () => axiosClient.get(import.meta.env.VITE_API_TOTAL_ORDERS)
};

export default totalOrdersApi;