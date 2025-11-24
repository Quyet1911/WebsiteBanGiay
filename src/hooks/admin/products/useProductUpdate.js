import { useUpdate } from "../../useUpdate";

export const useProductUpdate = () => {
    // Sử dụng hook useUpdate chung
    const {
        updateData,
        loading: isSaving,
        error: updateError
    } = useUpdate("/api/Products");

    const updateProduct = async ({ id, product, selectedImageFile, initialProductImage }) => {

        // 1. Xử lý logic ảnh:
        // Vì không thể upload file mới, nếu người dùng chọn file, ta phải bỏ qua và dùng lại ảnh cũ (URL)
        let imageToKeep = product.image;

        if (selectedImageFile) {
            console.warn("Backend chưa hỗ trợ upload file. Hệ thống sẽ giữ lại ảnh cũ.");
            // Quay về dùng ảnh ban đầu (URL) thay vì file blob vừa chọn
            imageToKeep = initialProductImage;
        }

        // 2. Tạo object JSON (Thay vì FormData)
        // Các tên trường (key) phải khớp chính xác với Model C# (UpdateProductRequestModel)
        const payload = {
            productId: product.productId,
            productName: product.productName,
            price: Number(product.price),
            sale: product.sale || "",
            detail: product.detail || "",
            productKind: product.productKind,
            // Backend cần List<string>, ta gửi mảng chứa 1 URL ảnh
            imageUrls: imageToKeep ? [imageToKeep] : [],

            // Các trường dưới đây Backend chưa có trong Model UpdateProductRequestModel 
            // nhưng gửi kèm cũng không sao (sẽ bị bỏ qua)
            quantitySell: Number(product.quantitySell),
            size: product.size
        };

        // 3. Gọi API
        try {
            // Axios mặc định gửi JSON khi data là object
            await updateData(id, payload, "PUT");
        } catch (err) {
            console.error("Lỗi từ useProductUpdate:", err);
            throw err;
        }
    };

    return { updateProduct, isSaving, updateError };
};