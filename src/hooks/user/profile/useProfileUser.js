// src/hooks/user/useProfileUser.js
// (File này đã hoàn chỉnh, dùng để LẤY dữ liệu)

import { useFetch } from "@hooks/useFetch";
import profileUserApi from "@apis/user/profileUserApi";
import { useAuth } from "@contexts/AuthContext";
import { useMemo } from "react";

const EMPTY_PROFILE = {}; // Dùng object rỗng
 
export const useProfileUser = () => {
    const { user, isAuthenticated } = useAuth();
    const userId = user?.id;

    const fetcher = useMemo(() => {
        return () => {
            if (isAuthenticated && userId) {
                return profileUserApi.getProfileUser(userId);
            }
            return Promise.resolve(EMPTY_PROFILE); 
        }
    }, [userId, isAuthenticated]);

    const { data, loading, error, refetch } = useFetch(fetcher, [userId, isAuthenticated]);

    return {
        profile: data || EMPTY_PROFILE, 
        loading,
        error,
        refetch,
    };
};