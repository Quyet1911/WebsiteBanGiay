import axiosClient from "../axiosClient";

const totalRevenueApi = {
    getAll: () => axiosClient.get(import.meta.env.VITE_API_DASHBOARD),
};

export default totalRevenueApi;
