import axiosClient from "@apis/axiosClient";

const forgotPasswordApi = {
    forgotPassword: (email) => {
        return axiosClient.post(import.meta.env.VITE_API_FORGOT_PASSWORD, email)
    }
};

export default forgotPasswordApi;