// src/apis/user/profileUserApi.js

import axiosClient from "@apis/axiosClient";

const PROFILE_API_ENDPOINT = import.meta.env.VITE_API_PROFILE;

const profileUserApi = {
    getProfileUser: (userId) => {
        if (!userId) {
            return Promise.reject(new Error("User ID is required."));
        }
        const url = `${PROFILE_API_ENDPOINT}/${userId}`;
        return axiosClient.get(url);
    },

    updateProfile: (userId, formData) => {
        if (!userId) {
            return Promise.reject(new Error("User ID is required."));
        }
        const url = `${PROFILE_API_ENDPOINT}/${userId}`;
        
        // Khi gửi FormData, chúng ta cần ghi đè header 'Content-Type'
        // mà axiosClient đã đặt cứng là 'application/json'
        // (Giống với productAddApi.js)
        return axiosClient.put(url, formData, {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        });
    }
};

export default profileUserApi;