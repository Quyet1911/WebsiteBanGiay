import axiosClient from "@apis/axiosClient";

const buyHistoryApi = {
    getOrders: (status = "", page = 1, pageSize = 10) => {
        const url = import.meta.env.VITE_API_BUY_HISTORY;

        const params = new URLSearchParams();

        if (status && status !== "ALL") {
            params.append("status", status);
        }

        params.append("page", page);
        params.append("pageSize", pageSize);

        return axiosClient.get(`${url}?${params.toString()}`);
    },
};

export default buyHistoryApi;
