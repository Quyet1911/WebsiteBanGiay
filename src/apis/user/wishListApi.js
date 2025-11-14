import axiosClient from "@apis/axiosClient";

const WISHLIST_API_ENDPOINT = import.meta.env.VITE_API_WISHLIST;

const wishListApi = {

    getWishList: (userId) => {
        // Chỉ gọi API nếu có userId
        if (!userId) {
            return Promise.reject(new Error("User ID is required."));
        }
        
        // Tạo URL đầy đủ
        const url = `${WISHLIST_API_ENDPOINT}/${userId}`;
        
        return axiosClient.get(url);
    }
};

export default wishListApi;