// src/apis/user/profileUserApi.js

import axiosClient from "@apis/axiosClient";

const PROFILE_API_ENDPOINT = import.meta.env.VITE_API_PROFILE;

const profileUserApi = {
    getProfileUser: () => {
        const url = `${PROFILE_API_ENDPOINT}`;
        return axiosClient.get(url);
    },

    updateProfile: (data) => {
        const url = `${PROFILE_API_ENDPOINT}`;
        
        return axiosClient.patch(url, data);
    }
};

export default profileUserApi;