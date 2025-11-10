import { useFetch } from "@hooks/useFetch";
import totalQuantitySoldApi from "@apis/admin/dashboard/totalQuantitySoldApi";

export const useTotalQuantitySold = () => {
    const { data, loading, error, refetch } = useFetch(totalQuantitySoldApi.getAll, []);

    return {
        totalQuantitySold: data?.totalQuantitySold,
        loading,
        error,
        refetch,
    };
};