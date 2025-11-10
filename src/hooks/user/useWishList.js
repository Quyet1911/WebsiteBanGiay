// src/hooks/user/useWishList.js

import { useFetch } from "@hooks/useFetch";
import wishListApi from "@apis/user/wishListApi";
import { useAuth } from "@contexts/AuthContext";
import { useMemo } from "react";

// 1. Define a stable empty array constant
const EMPTY_WISHLIST = [];

export const useWishList = () => {
    const { user, isAuthenticated } = useAuth();
    const userId = user?.id;

    const fetcher = useMemo(() => {
        return () => {
            if (isAuthenticated && userId) {
                return wishListApi.getWishList(userId);
            }
            // 2. Return a promise resolving to the stable array
            return Promise.resolve(EMPTY_WISHLIST);
        }
    }, [userId, isAuthenticated]);

    const { data, loading, error, refetch } = useFetch(fetcher, [userId, isAuthenticated]);

    return {
        // 3. Return the stable array if data is null
        wishList: data || EMPTY_WISHLIST, 
        loading,
        error,
        refetch,
    };
};