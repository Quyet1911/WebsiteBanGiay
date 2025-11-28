import { useFetch } from "@hooks/useFetch";
import productUserApi from "@apis/user/productUserApi";
import { useMemo } from "react";

const EMPTY_ARRAY = [];

export const useAllProducts = (params) => {
    const fetcher = useMemo(() => {
        return () => {
            return productUserApi.getAllProducts(params);
        };
    }, [JSON.stringify(params)]);

    const { data, loading, error, refetch } = useFetch(fetcher, [JSON.stringify(params)]);

    return {
        products: Array.isArray(data) ? data : (data?.data || EMPTY_ARRAY),
        loading,
        error,
        refetch,
    };
};