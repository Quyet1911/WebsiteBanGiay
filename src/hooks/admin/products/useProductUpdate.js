import { useUpdate } from "../../useUpdate";

export const useProductUpdate = () => {
    // Sử dụng hook useUpdate chung
    const {
        updateData,
        loading: isSaving,
        error: updateError
    } = useUpdate("/api/Products");

    /**
     * Hàm xử lý việc cập nhật sản phẩm.
     * @param {object} params
     * @param {string} params.id - ID của sản phẩm cần cập nhật.
     * @param {object} params.product - Đối tượng state 'product' từ component.
     * @param {File} params.selectedImageFile - File ảnh mới (nếu có).
     * @param {string} params.initialProductImage - URL ảnh gốc (để kiểm tra xóa ảnh).
     */
    const updateProduct = async ({ id, product, selectedImageFile, initialProductImage }) => {
        // 1. Xây dựng FormData
        const formData = new FormData();
        formData.append("productId", product.productId);
        formData.append("productName", product.productName);
        formData.append("productKind", product.productKind);
        formData.append("price", Number(product.price));
        formData.append("quantitySell", Number(product.quantitySell));
        formData.append("sale", product.sale || "");
        formData.append("detail", product.detail || "");
        formData.append("size", product.size);

        if (selectedImageFile) {
            // Nếu có file ảnh mới, thêm vào "ImageFile"
            formData.append("ImageFile", selectedImageFile);
        } else if (!product.image && initialProductImage) {
            // Nếu ảnh hiện tại là null VÀ có ảnh ban đầu,
            // nghĩa là người dùng đã xóa ảnh
            formData.append("DeleteExistingImage", "true");
        }

        // 2. Gọi API
        try {
            // updateData trả về từ useUpdate(id, payload, method)
            await updateData(id, formData, "PUT");
            // Không cần trả về gì, chỉ cần không ném lỗi là thành công
        } catch (err) {
            // Ném lỗi ra ngoài để component cha (ProductFix) có thể bắt và xử lý
            console.error("Lỗi từ useProductUpdate:", err);
            throw err;
        }
    };

    // Trả về hàm xử lý và trạng thái
    return { updateProduct, isSaving, updateError };
};