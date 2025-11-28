import axiosClient from "@apis/axiosClient";

const CART_API_ENDPOINT = import.meta.env.VITE_API_CART;

const cartApi = {
    getCart: (userId) => {
        if (!userId) {
            return Promise.reject(new Error("User ID is required."));
        }

        const url = `${CART_API_ENDPOINT}/${userId}`;

        return axiosClient.get(url);
    },

    addToCart: (data) => {
        const url = `${CART_API_ENDPOINT}/addCart`;
        return axiosClient.post(url, data);
    },

    removeItems: (payload) => {
        const url = `${CART_API_ENDPOINT}/deleteItems`;
        return axiosClient.delete(url, { data: payload });
    },

    updateItem: (data) => {
        const url = `${CART_API_ENDPOINT}/updateItem`;
        return axiosClient.patch(url, data);
    }


};

export default cartApi;