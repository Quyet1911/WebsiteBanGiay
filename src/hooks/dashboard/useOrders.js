import { useFetch } from "../useFetch";
import orderApi from "../../apis/dashboard/orderApi";

export const useOrders = () => {
    const { data, loading, error, refetch } = useFetch(orderApi.getAll, []);

    return {
        order: data,
        loading,
        error,
        refetch,
    };
};