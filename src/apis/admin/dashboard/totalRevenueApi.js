import axiosClient from "@apis/axiosClient";

const totalRevenueApi = {
    getAll: () => axiosClient.get(import.meta.env.VITE_API_TOTAL_ORDERS),
};

export default totalRevenueApi;
