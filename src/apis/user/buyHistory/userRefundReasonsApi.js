import axiosClient from "@apis/axiosClient";

const userRefundReasonsApi = {
    getReasons: () => {
        const url = import.meta.env.VITE_API_REFUND_REASON;

        return axiosClient.get(url);
    },
};

export default userRefundReasonsApi;
