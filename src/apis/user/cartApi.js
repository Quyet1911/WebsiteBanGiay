// src/apis/user/cartApi.js
import axiosClient from "@apis/axiosClient";

// Lấy endpoint cơ sở từ biến môi trường
const CART_API_ENDPOINT = import.meta.env.VITE_API_CART;

const cartApi = {
    /**
     * Lấy danh sách giỏ hàng bằng userId
     * Gọi tới GET /api/Cart/{userId} (Dựa trên VITE_API_CART)
     */
    getCart: (userId) => {
        // Chỉ gọi API nếu có userId
        if (!userId) {
            return Promise.reject(new Error("User ID is required."));
        }
        
        // Tạo URL đầy đủ
        const url = `${CART_API_ENDPOINT}/${userId}`;
        
        // In ra console để debug (bạn có thể xóa sau)
        console.log("Calling Cart API:", url);

        return axiosClient.get(url);
    }
};

export default cartApi;