import { useFetch } from "@hooks/useFetch";
import voucherApi from "@apis/admin/vouchers/voucherApi";

export const useVouchers = (params) => {
    const fetcher = () => voucherApi.getVouchers(params);

    const { data, loading, error, refetch } = useFetch(fetcher, [params]);

    return {
        vouchersData: data,
        loading,
        error,
        refetch,
    };
};