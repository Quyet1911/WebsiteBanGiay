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
    }
};

export default authApi;