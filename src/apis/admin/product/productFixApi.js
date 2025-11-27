import axiosClient from "@apis/axiosClient";

const productFixApi = {
    getById: (id) => {
        const url = `/api/Products/${id}`;
        return axiosClient.get(url);
    },

    update: ({ id, data }) => {
        const url = `/api/Products/${id}`;
        return axiosClient.put(url, data);
    },

    deleteById: (id) => {
        const url = `/api/Products/${id}`;
        return axiosClient.delete(url);
    }
};

export default productFixApi;