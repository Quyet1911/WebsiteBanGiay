import axiosClient from "@apis/axiosClient";

// Lấy endpoint cơ sở từ biến môi trường
const WISHLIST_API_ENDPOINT = import.meta.env.VITE_API_WISHLIST;

const wishListApi = {
    /**
     * Lấy danh sách yêu thích bằng userId
     * Gọi tới GET /api/Products/favorites/{userId}
     */
    getWishList: (userId) => {
        // Chỉ gọi API nếu có userId
        if (!userId) {
            return Promise.reject(new Error("User ID is required."));
        }
        
        // Tạo URL đầy đủ
        const url = `${WISHLIST_API_ENDPOINT}/${userId}`;
        
        // In ra console để debug (bạn có thể xóa sau)
        console.log("Calling WishList API:", url);

        return axiosClient.get(url);
    }
};

export default wishListApi;