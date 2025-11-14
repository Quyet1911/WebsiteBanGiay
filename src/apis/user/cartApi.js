import axiosClient from "@apis/axiosClient";

const CART_API_ENDPOINT = import.meta.env.VITE_API_CART;

const cartApi = {
    getCart: (userId) => {
        if (!userId) {
            return Promise.reject(new Error("User ID is required."));
        }
        
        // Tạo URL đầy đủ
        const url = `${CART_API_ENDPOINT}/${userId}`;
        
        return axiosClient.get(url);
    }
};

export default cartApi;