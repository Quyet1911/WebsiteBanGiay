import axiosClient from "@apis/axiosClient";

const productAddApi = {

    uploadImage: async (formData) => {

        const url = '/api/Products/upload-images';
        const response = await axiosClient.post(url, formData, {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        });

        return response;
    },

    create: (data) => {
        const url = import.meta.env.VITE_API_CREATE_PRODUCT;
        return axiosClient.post(url, data);
    }

};

export default productAddApi;