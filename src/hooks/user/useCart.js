// src/hooks/user/useCart.js

import { useFetch } from "@hooks/useFetch";
import cartApi from "@apis/user/cartApi";
import { useAuth } from "@contexts/AuthContext";
import { useMemo } from "react";

// 1. Define a stable empty array constant
const EMPTY_CART = [];

export const useCart = () => {
    const { user, isAuthenticated } = useAuth();
    const userId = user?.id;

    const fetcher = useMemo(() => {
        return () => {
            if (isAuthenticated && userId) {
                return cartApi.getCart(userId);
            }
            // 2. Return a promise resolving to the stable array
            return Promise.resolve(EMPTY_CART); 
        }
    }, [userId, isAuthenticated]);

    const { data, loading, error, refetch } = useFetch(fetcher, [userId, isAuthenticated]);

    return {
        // 3. Return the stable array if data is null
        cart: data || EMPTY_CART, 
        loading,
        error,
        refetch,
    };
};