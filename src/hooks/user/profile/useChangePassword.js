// src/hooks/user/useChangePassword.js (File mới)

import { useState } from 'react';
import authApi from '@apis/authApi';

export const useChangePassword = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);

    const changePassword = async (currentPassword, newPassword, confirmPassword) => {
        setIsLoading(true);
        setError(null);
        setSuccess(false);

        // 1. Kiểm tra mật khẩu xác nhận
        if (newPassword !== confirmPassword) {
            setError({ message: "Mật khẩu mới và mật khẩu xác nhận không khớp." });
            setIsLoading(false);
            return;
        }

        // 2. Gọi API
        try {
            await authApi.changePassword({ 
                currentPassword, 
                newPassword, 
                confirmPassword 
            });
            setSuccess(true);
        } catch (err) {
            setError(err.response?.data || { message: err.message });
        } finally {
            setIsLoading(false);
        }
    };

    return { changePassword, isLoading, error, success };
};