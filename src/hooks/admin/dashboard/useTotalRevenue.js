import { useFetch } from "@hooks/useFetch";
import totalRevenueApi from "@apis/admin/dashboard/totalRevenueApi";

export const useTotalRevenue = () => {
    const { data, loading, error, refetch } = useFetch(totalRevenueApi.getAll, []);

    return {
        totalRevenue: data?.totalRevenue,
        loading,
        error,
        refetch,
    };
};