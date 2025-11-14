import { useFetch } from "@hooks/useFetch";
import productUserApi from "@apis/user/productUserApi";
import { useMemo } from "react";

const EMPTY_PRODUCT_DETAIL = {}; // Dùng object rỗng

export const useProductUser = (productId) => {
    const fetcher = useMemo(() => {
        return () => {
            if (productId) {    
                return productUserApi.getProduct(productId);
            }
            return Promise.resolve(EMPTY_PRODUCT_DETAIL);
        }
    }, [productId]);

    const { data, loading, error, refetch } = useFetch(fetcher, [productId]);
    return {
        productDetail: data || EMPTY_PRODUCT_DETAIL,
        loading,
        error,
        refetch,
    };
};
