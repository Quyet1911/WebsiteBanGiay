import axiosClient from "@apis/axiosClient";

const totalQuantitySoldApi = {
    getAll: () => axiosClient.get(import.meta.env.VITE_API_QUANTITY_SOLD),
};

export default totalQuantitySoldApi;
