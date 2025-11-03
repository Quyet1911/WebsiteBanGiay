import { useFetch } from "../useFetch";
import totalQuantitySoldApi from "../../apis/dashboard/totalQuantitySoldApi";

export const useTotalQuantitySold = () => {
    const { data, loading, error, refetch } = useFetch(totalQuantitySoldApi.getAll, []);

    return {
        totalQuantitySold: data?.totalQuantitySold,
        loading,
        error,
        refetch,
    };
};