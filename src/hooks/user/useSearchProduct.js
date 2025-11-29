import { useState, useEffect } from "react";
import searchProductApi from "@apis/user/searchProductApi";

const useSearchProduct = (debouncedValue) => {
    const [searchResult, setSearchResult] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!debouncedValue.trim()) {
            setSearchResult([]);
            return;
        }

        const fetchApi = async () => {
            setLoading(true);
            try {
                const response = await searchProductApi.search(debouncedValue);
                
                const data = Array.isArray(response) ? response : response.data;
                setSearchResult(data || []);
            } catch (error) {
                console.error("Lỗi tìm kiếm sản phẩm:", error);
                setSearchResult([]);
            } finally {
                setLoading(false);
            }
        };

        fetchApi();
    }, [debouncedValue]);

    return { searchResult, loading };
};

export default useSearchProduct;
