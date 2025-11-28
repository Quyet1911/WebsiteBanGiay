import { useState } from 'react';
import productFixApi from "@apis/admin/product/productFixApi";
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';

export const useProductDelete = () => {
    const [isDeleting, setIsDeleting] = useState(false);
    const [deleteError, setDeleteError] = useState(null);

    const handleDeleteProduct = async (id, onSuccess) => {
        setDeleteError(null);

        const result = await Swal.fire({
            title: `Bạn có chắc chắn muốn xóa sản phẩm ${id}?`,
            text: 'Không thể hoàn tác khi xóa',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Xóa',
            cancelButtonText: 'Hủy',
        });

        if (!result.isConfirmed) {
            return;
        }

        setIsDeleting(true);

        try {
            await productFixApi.deleteById(id);
            toast.success("Xóa sản phẩm thành công!");

            if (typeof onSuccess === 'function') {
                onSuccess();
            }
        } catch (error) {
            console.error("Lỗi khi xóa sản phẩm:", error);
            const errorMessage =
                error.response?.data?.message || "Có lỗi xảy ra khi xóa sản phẩm.";
            setDeleteError(errorMessage);
            toast.error(errorMessage);
        } finally {
            setIsDeleting(false);
        }
    };

    return {
        handleDeleteProduct,
        isDeleting,
        deleteError,
    };
};
