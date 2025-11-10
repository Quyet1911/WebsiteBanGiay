import { useFetch } from "@hooks/useFetch";
import productInfoApi from "@apis/admin/product/productInfoApi";

export const useProductInfo = () => {
    const { data, loading, error, refetch } = useFetch(productInfoApi.getAll, []);

    return {
        productInfo: data,
        loading,
        error,
        refetch,
    };
};