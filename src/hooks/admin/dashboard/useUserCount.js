import { useFetch } from "@hooks/useFetch";
import userCountApi from "@apis/admin/dashboard/userCountApi";

export const useUserCount = () => {
    const { data, loading, error, refetch } = useFetch(userCountApi.getAll, []);

    return {
        count: data?.totalUsers,
        loading,
        error,
        refetch,
    };
};