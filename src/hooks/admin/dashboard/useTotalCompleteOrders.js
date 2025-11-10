import { useFetch } from "@hooks/useFetch";
import totalCompleteOrdersApi from "@apis/admin/dashboard/totalCompleteOrdersApi";

export const useTotalCompleteOrders = () => {
    const { data, loading, error, refetch } = useFetch(totalCompleteOrdersApi.getAll, []);

    return {
        totalCompleteOrders: data?.totalCompletedOrders,
        loading,
        error,
        refetch,
    };
};