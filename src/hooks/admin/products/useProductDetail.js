import { useFetch } from "@hooks/useFetch";
import productDetailApi from "@apis/admin/product/productDetailApi";

// Hook bây giờ sẽ nhận 'id'
export const useProductDetail = (id) => {
    
    // Tạo hàm fetcher mới. Hàm này sẽ được tạo lại mỗi khi 'id' thay đổi,
    // điều này kích hoạt 'useCallback' bên trong 'useFetch'.
    const fetcher = () => {
        // Chỉ gọi API nếu có 'id'.
        // Nếu không có id (ví dụ: trang vừa tải), trả về null.
        if (!id) return Promise.resolve(null);
        
        // Gọi hàm API mới
        return productDetailApi.getById(id);
    };

    // Truyền 'fetcher' mới và [id] vào dependencies
    // Khi 'id' thay đổi, 'useFetch' sẽ tự động chạy lại 'useEffect'
    // và gọi 'fetchData' (vì dependencies [id] đã thay đổi).
    const { data, loading, error, refetch } = useFetch(fetcher, [id]);

    return {
        productDetail: data,
        loading,
        error,
        refetch,
    };
};