import axiosClient from "@apis/axiosClient";

const orderCompleteApi = {
    completeOrder: (id) => {
        const url = import.meta.env.VITE_API_COMPLETE_ORDER;

        return axiosClient.patch(`${url}/${id}/complete`);
    },
};

export default orderCompleteApi;
