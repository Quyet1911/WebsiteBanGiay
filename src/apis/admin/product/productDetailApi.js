import axiosClient from "@apis/axiosClient";

const productDetailApi = {
    getById: (id) => {
        const url = `${import.meta.env.VITE_API_PRODUCT_INFO}/${id}`;
        return axiosClient.get(url);
    }
};

export default productDetailApi;
