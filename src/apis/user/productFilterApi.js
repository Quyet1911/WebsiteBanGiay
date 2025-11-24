import axiosClient from "@apis/axiosClient";

// Sử dụng endpoint sản phẩm từ biến môi trường
const PRODUCT_ENDPOINT = import.meta.env.VITE_API_PRODUCT;

const productFilterApi = {
    /**
     * Lấy tất cả sản phẩm để thực hiện lọc phía Client (Client-side filtering).
     * Sau này nếu Backend hỗ trợ filter params (VD: ?minPrice=100&size=40),
     * chỉ cần cập nhật hàm này truyền params vào axiosClient.
     */
    getAllForFilter: () => {
        return axiosClient.get(PRODUCT_ENDPOINT);
    },

    /**
     * Nếu muốn tối ưu tải ban đầu chỉ theo danh mục (Backend đã hỗ trợ cái này).
     * Tuy nhiên để lọc giá/size chính xác thì vẫn cần load hết danh sách ở client
     * trong kiến trúc hiện tại.
     */
    getByCategory: (category) => {
        return axiosClient.get(`${PRODUCT_ENDPOINT}/by-kind/${category}`);
    }
};

export default productFilterApi;