import { useFetch } from "@hooks/useFetch";
import pendingOrdersApi from "@apis/admin/analyst/pendingOrdersApi";

export const usePendingOrders = () => {
    const fetcher = pendingOrdersApi.getPendingOrders;

    const {data, loading, error, refetch} = useFetch(fetcher, [])

    return {
        pendingOrders: data?.items,
        loading,
        error,
        refetch
    };
};