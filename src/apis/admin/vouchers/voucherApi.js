import axiosClient from "@apis/axiosClient";

// Lấy endpoint từ file .env (Sau khi sửa .env, giá trị này là: /api/Voucher)
const VOUCHER_API_ENDPOINT = import.meta.env.VITE_API_VOUCHER_ADMIN; 

const voucherApi = {
    /**
     * Lấy danh sách voucher (Admin)
     * GET /api/Voucher/admin/vouchers
     */
    getVouchers: (params) => {
        // Cần thêm đuôi /admin/vouchers vào
        const url = `${VOUCHER_API_ENDPOINT}/admin/vouchers`;
        return axiosClient.get(url, { params });
    },

    /**
     * Tạo voucher (Admin)
     * POST /api/Voucher/admin/createVoucher
     */
    createVoucher: (data) => {
        // URL kết quả: /api/Voucher/admin/createVoucher
        const url = `${VOUCHER_API_ENDPOINT}/admin/createVoucher`;
        return axiosClient.post(url, data);
    },

    /**
     * Cập nhật voucher (Admin)
     * PUT /api/Voucher/{id}
     */
    updateVoucher: (id, data) => {
        // URL kết quả: /api/Voucher/{id}
        const url = `${VOUCHER_API_ENDPOINT}/${id}`;
        return axiosClient.put(url, data);
    },

    /**
     * Xóa voucher (Admin)
     * DELETE /api/Voucher/{id}
     */
    deleteVoucher: (id) => {
        // URL kết quả: /api/Voucher/{id}
        const url = `${VOUCHER_API_ENDPOINT}/${id}`;
        return axiosClient.delete(url);
    }
};

export default voucherApi;