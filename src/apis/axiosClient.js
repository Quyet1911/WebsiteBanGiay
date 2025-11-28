import axios from "axios";

const axiosClient = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

// Interceptor
axiosClient.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

// Xử lý lỗi chung
axiosClient.interceptors.response.use(
    (response) => response,
    (error) => {
        const { status } = error.response || {};
        const originalRequest = error.config;

        if (status === 401) {
            if (originalRequest.url.includes('/login') || originalRequest.url.includes('auth/admin-login')) {
                return Promise.reject(error);
            }

            localStorage.removeItem('access_token');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);


export default axiosClient;
