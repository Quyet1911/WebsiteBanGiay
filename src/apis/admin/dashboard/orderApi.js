import axiosClient from "@apis/axiosClient";

const orderApi = {
    getAll: () => axiosClient.get(import.meta.env.VITE_API_ORDERS),
};

export default orderApi;
