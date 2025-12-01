import { useFetch } from "@hooks/useFetch";
import cartApi from "@apis/user/cartApi";
import { useAuth } from "@contexts/AuthContext";
import { useMemo } from "react";

const EMPTY_CART = [];

export const useCart = () => {
    const { user, isAuthenticated } = useAuth();
    const userId = user?.id;

    const fetcher = useMemo(() => {
        return () => {
            if (isAuthenticated && userId) {
                return cartApi.getCart(userId);
            }
            return Promise.resolve(EMPTY_CART);
        }
    }, [userId, isAuthenticated]);

    const { data, loading, error, refetch } = useFetch(fetcher, [userId, isAuthenticated]);

    const normalizedCart = Array.isArray(data)
        ? data.map((item) => ({
            ...item,
            // ưu tiên field backend trả ra, fallback sang stt / id nếu có
            cartItemId: item.cartItemId ?? item.stt ?? item.id,
        }))
        : EMPTY_CART;

    return {
        cart: data || EMPTY_CART,
        loading,
        error,
        refetch,
    };
};