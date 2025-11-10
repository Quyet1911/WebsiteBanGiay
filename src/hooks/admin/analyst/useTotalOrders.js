import { useFetch } from "../../useFetch";
import totalOrdersApi from "@apis/admin/analyst/totalOrdersApi";

export const useTotalOrders = () => {
    const { data, loading, error, refetch } = useFetch(totalOrdersApi.getAll, []);

    return {
        totalOrders: data?.totalAllOrders,
        loading,
        error,
        refetch,
    };
};