import axiosClient from "@apis/axiosClient";

const userCountApi = {
    // Lấy tổng số khách hàng
    getAll: () => axiosClient.get(import.meta.env.VITE_API_TOTAL_USER),
};

export default userCountApi;
