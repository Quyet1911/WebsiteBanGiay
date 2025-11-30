import axiosClient from "@apis/axiosClient";

const forgotPasswordApi = {
    // 1. Gửi yêu cầu lấy mã OTP
    forgotPassword: (email) => {
        // Backend mong đợi: { "email": "..." }
        return axiosClient.post('/api/Auth/forgot-password', { email: email });
    },

    // 2. Gửi yêu cầu đặt lại mật khẩu (kèm OTP và mật khẩu mới)
    resetPassword: (data) => {
        // Backend mong đợi: { email, otp, newPassword, confirmPassword }
        return axiosClient.post('/api/Auth/reset-password', data);
    }
};

export default forgotPasswordApi;