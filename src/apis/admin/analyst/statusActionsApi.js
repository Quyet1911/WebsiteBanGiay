import axiosClient from "@apis/axiosClient";

const statusActionsApi = {
    confirm: (id) => {
        const urlConfirm = `${import.meta.env.VITE_API_ORDER_STATUS}/${id}/confirm`;
        return axiosClient.patch(urlConfirm)
    },

    ship: (id) => {
        const urlShip = `${import.meta.env.VITE_API_ORDER_STATUS}/${id}/ship`;
        return axiosClient.patch(urlShip)
    },

    complete: (id) => {
        const urlComplete = `${import.meta.env.VITE_API_ORDER_STATUS}/${id}/complete`;
        return axiosClient.patch(urlComplete)
    },

    cancel: (id) => {
        const urlCancel = `${import.meta.env.VITE_API_ORDER_STATUS}/${id}/cancel`;
        return axiosClient.patch(urlCancel)
    },

};

export default statusActionsApi;