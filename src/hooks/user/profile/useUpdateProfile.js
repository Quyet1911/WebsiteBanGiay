// src/hooks/user/useUpdateProfile.js (TẠO FILE MỚI)

import { useUpdate } from "@hooks/useUpdate";
import profileUserApi from "@apis/user/profileUserApi";

export const useUpdateProfile = () => {
    // Dùng hook useUpdate chung
    const {
        updateData,
        loading: isUpdating, // Đổi tên loading
        error: updateError,   // Đổi tên error
        response
    } = useUpdate(import.meta.env.VITE_API_PROFILE); // Endpoint gốc

    /**
     * Hàm xử lý việc cập nhật hồ sơ.
     * @param {string} userId - ID của user
     * @param {FormData} formData - Dữ liệu form (bao gồm ảnh)
     */
    const updateProfile = async (userId, formData) => {
        try {
            // Chúng ta không dùng `updateData` từ `useUpdate`
            // vì hàm API của chúng ta (profileUserApi.updateProfile)
            // đã xử lý logic 'multipart/form-data'
            // Nên chúng ta gọi thẳng hàm API
            const res = await profileUserApi.updateProfile(userId, formData);
            return res; // Trả về kết quả

        } catch (err) {
            console.error("Lỗi từ useUpdateProfile:", err);
            throw err; // Ném lỗi ra để component xử lý
        }
    };

    return {
        updateProfile,
        isUpdating,
        updateError
    };
};