// src/hooks/user/profile/useUpdateProfile.js

import { useState } from "react";
import profileUserApi from "@apis/user/profileUserApi";

export const useUpdateProfile = () => {
    const [isUpdating, setIsUpdating] = useState(false);
    const [updateError, setUpdateError] = useState(null);

    const updateProfile = async (data) => {
        setIsUpdating(true);
        setUpdateError(null);

        try {
            const res = await profileUserApi.updateProfile(data);
            return res;
        } catch (err) {
            // Lấy message rõ ràng từ backend nếu có
            const backendError = err?.response?.data || err;
            setUpdateError(backendError);
            throw backendError;
        } finally {
            setIsUpdating(false);
        }
    };

    return {
        updateProfile,
        isUpdating,
        updateError,
    };
};
