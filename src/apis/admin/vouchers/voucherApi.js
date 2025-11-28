import axiosClient from "@apis/axiosClient";
const VOUCHER_API_ENDPOINT = import.meta.env.VITE_API_VOUCHER_ADMIN; 

const voucherApi = {
    getVouchers: (params) => {
        const url = `${VOUCHER_API_ENDPOINT}/admin/vouchers`;
        return axiosClient.get(url, { params });
    },
    
    createVoucher: (data) => {
        const url = `${VOUCHER_API_ENDPOINT}/admin/createVoucher`;
        return axiosClient.post(url, data);
    },

    updateVoucher: (id, data) => {
        const url = `${VOUCHER_API_ENDPOINT}/${id}`;
        return axiosClient.put(url, data);
    },

    deleteVoucher: (id) => {
        const url = `${VOUCHER_API_ENDPOINT}/${id}`;
        return axiosClient.delete(url);
    }
};

export default voucherApi;