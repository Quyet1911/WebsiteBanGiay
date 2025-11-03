import { useFetch } from "../useFetch";
import productFixApi from "../../apis/product/productFixApi";

// Hook bây giờ sẽ nhận 'id'
export const useProductFix = (id) => {
    
    // Tạo hàm fetcher mới. Hàm này sẽ được tạo lại mỗi khi 'id' thay đổi,
    // điều này kích hoạt 'useCallback' bên trong 'useFetch'.
    const fetcher = () => {
        // Chỉ gọi API nếu có 'id'.
        // Nếu không có id (ví dụ: trang vừa tải), trả về null.
        if (!id) return Promise.resolve(null);
        
        // Gọi hàm API mới
        return productFixApi.getById(id);
    };

    // Truyền 'fetcher' mới và [id] vào dependencies
    // Khi 'id' thay đổi, 'useFetch' sẽ tự động chạy lại 'useEffect'
    // và gọi 'fetchData' (vì dependencies [id] đã thay đổi).
    const { data, loading, error, refetch } = useFetch(fetcher, [id]);

    return {
        productFix: data,
        loading,
        error,
        refetch,
    };
};