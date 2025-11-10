import axiosClient from "@apis/axiosClient";

const productAddApi = {

    create: (formData) => {
        const url = import.meta.env.VITE_API_CREATE_PRODUCT;

        // Khi gửi FormData, chúng ta cần ghi đè header 'Content-Type'
        // mà axiosClient đã đặt cứng là 'application/json'
        return axiosClient.post(url, formData, {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        });
    }
};

export default productAddApi;