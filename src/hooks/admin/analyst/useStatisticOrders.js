import { useFetch } from "../../useFetch";
import statisticOrdersApi from "@apis/admin/analyst/statisticOrdersApi";

export const useTotalOrders = () => {
    const { data, loading, error, refetch } = useFetch(statisticOrdersApi.getAll, []);

    return {
        totalOrders: data?.totalOrders,
        pendingOrders: data?.pendingOrders,
        completedOrders: data?.completedOrders,
        cancelledOrders: data?.cancelledOrders,
        loading,
        error,
        refetch,
    };
};