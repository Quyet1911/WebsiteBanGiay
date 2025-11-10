import axiosClient from "@apis/axiosClient";

const customerApi = {
    getCustomers: (params) => {
        // params sẽ là { keyword: "...", page: 1, pageSize: 20 }
        return axiosClient.get(import.meta.env.VITE_API_CUSTOMER, { params });
    },

    /**
     * LƯU Ý: API (swagger.json) không cung cấp endpoint cho Admin để
     * - Cập nhật (Sửa) thông tin tài khoản (ví dụ: PUT /api/Statistics/customer/{id})
     * - Xóa tài khoản (ví dụ: DELETE /api/Statistics/customer/{id})
     */
};

export default customerApi;