import axiosClient from "@apis/axiosClient"; 

const productFixApi = {
    // ... (getById và update giữ nguyên)
    getById: (id) => {
        const url = `/api/Products/${id}`;
        return axiosClient.get(url);
    },
    update: (id, formData) => {
        const url = `/api/Products/${id}`;
        return axiosClient.put(url, formData);
    },
    
    /**
     * Phương thức DELETE: Xóa sản phẩm theo ID
     * Endpoint: DELETE /api/Products/{id}
     */
    deleteById: (id) => {
        const url = `/api/Products/${id}`;
        return axiosClient.delete(url);
    }
};

export default productFixApi;