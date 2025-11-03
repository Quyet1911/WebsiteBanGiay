import { useFetch } from "../useFetch";
import totalRevenueApi from "../../apis/dashboard/totalRevenueApi";

export const useTotalRevenue = () => {
    const { data, loading, error, refetch } = useFetch(totalRevenueApi.getAll, []);

    return {
        totalRevenue: data?.totalRevenue,
        loading,
        error,
        refetch,
    };
};