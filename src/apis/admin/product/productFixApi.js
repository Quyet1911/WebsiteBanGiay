import axiosClient from "@apis/axiosClient";

const productFixApi = {
    getById: (id) => {
        const url = `/api/Products/${id}`;
        return axiosClient.get(url);
    },

    uploadImage: async (formData) => {
        const url = '/api/Products/upload-images';
        return axiosClient.post(url, formData, {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        });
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