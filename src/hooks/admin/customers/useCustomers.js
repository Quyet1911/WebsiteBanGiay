import { useFetch } from "@hooks/useFetch";
import customerApi from "@apis/admin/customers/customerApi";

/**
 * Hook để lấy danh sách tài khoản (khách hàng)
 * @param {object} params - { keyword, page, pageSize }
 */
export const useCustomers = (params) => {
    // Tạo hàm fetcher
    const fetcher = () => customerApi.getCustomers(params);

    // Truyền fetcher và dependencies (params) vào useFetch
    const { data, loading, error, refetch } = useFetch(fetcher, [params]);

    return {
        // Dữ liệu trả về từ API (AccountModelPagedResult)
        customersData: data, // Sẽ chứa { items: [], totalPages, ... }
        loading,
        error,
        refetch,
    };
};