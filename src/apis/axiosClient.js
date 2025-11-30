// src/apis/axiosClient.js
import axios from "axios";

const axiosClient = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

// Interceptor Request: Gửi kèm token
axiosClient.interceptors.request.use((config) => {
    const token = localStorage.getItem("token"); // SỬA: Dùng đúng key 'token'
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

// Interceptor Response: Xử lý lỗi 401
axiosClient.interceptors.response.use(
    (response) => response,
    (error) => {
        const { status } = error.response || {};
        const originalRequest = error.config;

        if (status === 401) {
            // Tránh vòng lặp vô tận nếu lỗi xảy ra ngay tại API login
            if (originalRequest.url.includes('/login') || originalRequest.url.includes('auth/admin-login')) {
                return Promise.reject(error);
            }

            // Xóa token (SỬA: Dùng đúng key 'token')
            localStorage.removeItem('token');

            window.location.href = '/login';

            return Promise.reject(error);
        }
        return Promise.reject(error);
    }
);

export default axiosClient;