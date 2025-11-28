import { useState } from 'react';
import productFixApi from "@apis/admin/product/productFixApi";

export const useProductDelete = () => {
    const [isDeleting, setIsDeleting] = useState(false);
    const [deleteError, setDeleteError] = useState(null);

    const handleDeleteProduct = async (id, onSuccess) => {
        setIsDeleting(true);
        setDeleteError(null);

        try {
            await productFixApi.deleteById(id);

            toast.success("Xóa sản phẩm thành công!");

            if (onSuccess && typeof onSuccess === 'function') {
                onSuccess();
            }

        } catch (error) {
            console.error("Lỗi khi xóa sản phẩm:", error);
            const errorMessage = error.response?.data?.message || "Có lỗi xảy ra khi xóa sản phẩm.";
            setDeleteError(errorMessage);
            toast.error(errorMessage);
        } finally {
            setIsDeleting(false);
        }
    };

    return {
        handleDeleteProduct,
        isDeleting,
        deleteError
    };
};