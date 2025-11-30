import { useFetch } from "@hooks/useFetch";
import filterOrdersApi from "@apis/admin/analyst/filterOrdersApi";
import { useCallback } from "react";

export const useFilterOrders = (params) => {
    const paramsKey = JSON.stringify(params);

    const fetcher = useCallback(() => {
        if (!params) return Promise.resolve(null);
        return filterOrdersApi.getOrdersByStatus(params);
    }, [paramsKey]);

    const { data, loading, error, refetch } = useFetch(fetcher, [paramsKey]);

    return {
        orders: data?.items || [], 
        totalItems: data?.totalItems || 0,
        totalPages: data?.totalPages || 0,
        loading,
        error,
        refetch,
    };
};