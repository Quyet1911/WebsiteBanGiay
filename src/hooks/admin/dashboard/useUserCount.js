import { useFetch } from "@hooks/useFetch"; // Đảm bảo đường dẫn chính xác
import userCountApi from "@apis/admin/dashboard/userCountApi";

export const useUserCount = () => {
    const { data: count, loading, error, refetch } = useFetch(userCountApi.getAll, []);

    return {
        count,
        loading,
        error,
        refetch,
    };
};