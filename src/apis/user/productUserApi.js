import axiosClient from "@apis/axiosClient";

const PRODUCT_ENDPOINT = import.meta.env.VITE_API_PRODUCT;

const productUserApi = {
    getAllProducts: (params) => {
        const url = PRODUCT_ENDPOINT;
        return axiosClient.get(url, { params });
    },

    getProduct: (productId) => {
        if (!productId) {
            return Promise.reject(new Error("Product ID is required."));
        }
        
        // Tạo URL đầy đủ
        const url = `${PRODUCT_ENDPOINT}/${productId}`;
        
        return axiosClient.get(url);
    }
};

export default productUserApi;