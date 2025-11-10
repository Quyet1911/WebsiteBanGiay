import axiosClient from "@apis/axiosClient";

const totalCompleteOrdersApi = {
    getAll: () => axiosClient.get(import.meta.env.VITE_API_DASHBOARD)
};

export default totalCompleteOrdersApi;