import { useFetch } from "@hooks/useFetch";
import filterOrdersApi from "@apis/admin/analyst/filterOrdersApi";

export const useFilterOrders = (params) => {

    const fetcher = () => {
        if (!params) return Promise.resolve(null);

        return filterOrdersApi.getOrdersByStatus(params);
    };

    const { data, loading, error, refetch } = useFetch(fetcher, [params]);

    return {
        orders: data?.items || data || [],
        loading,
        error,
        refetch,
    };
};