import axiosClient from "./axiosClient";

const authApi = {
    login: (data) => {
        const url = "/api/Auth/login"; //
        return axiosClient.post(url, data);
    },

    register: (data) => {
        const url = "/api/Auth/register"; //
        return axiosClient.post(url, data);
    },

    logout: () => {
        const url = "/api/Auth/logout"; //
        return axiosClient.post(url);
    },

    getProfile: () => {
        const url = "/api/Auth/profile"; //
        return axiosClient.get(url);
    },

    changePassword: (data) => {
        // Bạn cần thay thế bằng endpoint API đổi mật khẩu chính xác
        const url = "/api/Auth/change-password"; 
        return axiosClient.post(url, data);
    },
    
    forgotPassword: (email) => {
        const url = '/auth/forgot-password';
        return axiosClient.post(url, { email });
    },
};

export default authApi;