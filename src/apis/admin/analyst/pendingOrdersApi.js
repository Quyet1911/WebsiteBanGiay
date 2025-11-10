import axiosClient from "@apis/axiosClient";

const pendingOrdersApi = {
    getPendingOrders: () => {
        return axiosClient.get(import.meta.env.VITE_API_FILTER_BY_STATUS, {statuses: ['pending']})
    }
}

export default pendingOrdersApi;