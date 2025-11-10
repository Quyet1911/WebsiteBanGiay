import { useFetch } from "@hooks/useFetch";
import voucherApi from "@apis/admin/vouchers/voucherApi";

export const useVouchers = (params) => {
    // Tạo hàm fetcher
    const fetcher = () => voucherApi.getVouchers(params);

    // Truyền fetcher và dependencies (params) vào useFetch
    const { data, loading, error, refetch } = useFetch(fetcher, [params]);

    return {
        // Dữ liệu trả về từ API (StatisticAdminVoucherModelPagedResult)
        // items là mảng voucher, totalPages, v.v.
        vouchersData: data,
        loading,
        error,
        refetch,
    };
};