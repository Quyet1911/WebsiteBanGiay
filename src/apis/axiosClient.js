import axios from "axios";

const axiosClient = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

// Interceptor (nếu có token)
axiosClient.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

// Xử lý lỗi chung
axiosClient.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            // 1. Xóa token cũ
            localStorage.removeItem("token");
            localStorage.removeItem("user"); // Hoặc các key khác bạn lưu

            // 2. Chuyển hướng về trang đăng nhập
            // Lưu ý: Dùng window.location để reload lại app cho sạch state
            window.location.href = "/login";
        }

        console.error("API Error:", error.response?.data || error.message);
        return Promise.reject(error);
    }
);


export default axiosClient;
