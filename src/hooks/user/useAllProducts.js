import { useFetch } from "@hooks/useFetch";
import productUserApi from "@apis/user/productUserApi";
import { useMemo } from "react";

const EMPTY_ARRAY = [];

export const useAllProducts = (params) => {
    // useMemo giúp tránh tạo lại hàm fetcher không cần thiết
    const fetcher = useMemo(() => {
        return () => {
            return productUserApi.getAllProducts(params);
        };
    }, [JSON.stringify(params)]); // Dependencies thay đổi khi params thay đổi

    const { data, loading, error, refetch } = useFetch(fetcher, [JSON.stringify(params)]);

    return {
        // Tuỳ vào backend trả về array trực tiếp hay object có chứa data
        // Giả sử backend trả về array hoặc object { data: [] }
        products: Array.isArray(data) ? data : (data?.data || EMPTY_ARRAY),
        loading,
        error,
        refetch,
    };
};