import axiosClient from "@apis/axiosClient";

const productDetailApi = {
    getById: (id) => {
        // Giả định URL chi tiết sản phẩm có dạng: [API_URL]/[id]
        const url = `${import.meta.env.VITE_API_PRODUCT_INFO}/${id}`;
        return axiosClient.get(url);
    }
};

export default productDetailApi;
