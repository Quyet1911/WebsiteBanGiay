import axiosClient from "@apis/axiosClient";

const productInfoApi = {
    getAll: () => axiosClient.get(import.meta.env.VITE_API_PRODUCT_INFO),
};

export default productInfoApi;
