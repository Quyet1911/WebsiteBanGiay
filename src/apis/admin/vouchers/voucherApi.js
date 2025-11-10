import axiosClient from "@apis/axiosClient";

// Lấy endpoint từ file .env
const VOUCHER_API_ENDPOINT = import.meta.env.VITE_API_VOUCHER_ADMIN; // (ví dụ: /api/Voucher)

const voucherApi = {
    /**
     * Lấy danh sách voucher (Admin)
     * GET /api/Voucher/admin/vouchers
     */
    getVouchers: (params) => {
        // params có thể là { Search: "...", Page: 1, PageSize: 10 }
        const url = `${VOUCHER_API_ENDPOINT}/admin/vouchers`;
        return axiosClient.get(url, { params });
    },

    /**
     * Tạo voucher (Admin)
     * POST /api/Voucher/admin/createVoucher
     */
    createVoucher: (data) => {
        const url = `${VOUCHER_API_ENDPOINT}/admin/createVoucher`;
        return axiosClient.post(url, data);
    },

    /**
     * Cập nhật voucher (Admin)
     * PUT /api/Voucher/{id}
     */
    updateVoucher: (id, data) => {
        const url = `${VOUCHER_API_ENDPOINT}/${id}`;
        return axiosClient.put(url, data);
    },

    /**
     * Xóa voucher (Admin)
     * DELETE /api/Voucher/{id}
     */
    deleteVoucher: (id) => {
        const url = `${VOUCHER_API_ENDPOINT}/${id}`;
        return axiosClient.delete(url);
    }
};

export default voucherApi;