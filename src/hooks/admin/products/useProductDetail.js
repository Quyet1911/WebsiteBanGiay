import { useFetch } from "@hooks/useFetch";
import productDetailApi from "@apis/admin/product/productDetailApi";

export const useProductDetail = (id) => {
    
    const fetcher = () => {
        if (!id) return Promise.resolve(null);
        
        return productDetailApi.getById(id);
    };

    const { data, loading, error, refetch } = useFetch(fetcher, [id]);

    return {
        productDetail: data,
        loading,
        error,
        refetch,
    };
};