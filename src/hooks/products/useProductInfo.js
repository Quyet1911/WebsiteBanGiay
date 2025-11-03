import { useFetch } from "../useFetch";
import productInfoApi from "../../apis/product/productInfoApi";

export const useProductInfo = () => {
    const { data, loading, error, refetch } = useFetch(productInfoApi.getAll, []);

    return {
        productInfo: data,
        loading,
        error,
        refetch,
    };
};