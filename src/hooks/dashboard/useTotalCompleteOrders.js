import { useFetch } from "../useFetch";
import totalCompleteOrdersApi from "../../apis/dashboard/totalCompleteOrdersApi";

export const useTotalCompleteOrders = () => {
    const { data, loading, error, refetch } = useFetch(totalCompleteOrdersApi.getAll, []);

    return {
        totalCompleteOrders: data?.totalCompletedOrders,
        loading,
        error,
        refetch,
    };
};