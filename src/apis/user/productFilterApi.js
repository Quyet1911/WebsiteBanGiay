import axiosClient from "@apis/axiosClient";

const PRODUCT_ENDPOINT = import.meta.env.VITE_API_PRODUCT;

const productFilterApi = {
    getAllForFilter: () => {
        return axiosClient.get(PRODUCT_ENDPOINT);
    },

    getByCategory: (category) => {
        return axiosClient.get(`${PRODUCT_ENDPOINT}/by-kind/${category}`);
    }
};

export default productFilterApi;