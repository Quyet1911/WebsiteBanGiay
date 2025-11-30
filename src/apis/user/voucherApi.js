// src/apis/user/voucherApi.js
import axiosClient from '@apis/axiosClient';

const VOUCHER_API_ENDPOINT = import.meta.env.VITE_API_VOUCHER_USER;

const voucherApi = {
    getUserVouchers: (params = {}) => {
        const url = VOUCHER_API_ENDPOINT;
        return axiosClient.get(url, {
            params: {
                sort: 'enddate',
                desc: false,
                page: 1,
                pageSize: 20,
                ...params
            }
        });
    },
};

export default voucherApi;
