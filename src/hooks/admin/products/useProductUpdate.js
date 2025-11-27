import { useState } from 'react';
import productFixApi from "@apis/admin/product/productFixApi";
import axiosClient from "@apis/axiosClient";

export const useProductUpdate = () => {
    const [isProcessing, setIsProcessing] = useState(false);
    const [updateError, setUpdateError] = useState(null);

    const updateProductProcess = async (id, productData, imageFile) => {
        setIsProcessing(true);
        setUpdateError(null);

        try {
            let finalImageUrl = productData.image;

            // BƯỚC 1: Upload ảnh mới 
            if (imageFile) {
                const formData = new FormData();
                formData.append("files", imageFile);

                const uploadRes = await axiosClient.post('/api/Products/upload-images', formData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });

                if (uploadRes && uploadRes.imageUrls && uploadRes.imageUrls.length > 0) {
                    finalImageUrl = uploadRes.imageUrls[0];
                }
            }

            // BƯỚC 2: Chuẩn bị dữ liệu JSON đúng format Backend yêu cầu
            const payload = {
                productId: id,
                productName: productData.productName,
                price: parseFloat(productData.price),
                sale: parseInt(productData.sale) || 0,
                detail: productData.detail,
                productKind: productData.productKind,
                imageUrls: finalImageUrl ? [finalImageUrl] : [],
                sizes: productData.sizes || []
            };

            // BƯỚC 3: Gọi API Update
            const response = await productFixApi.update({ id, data: payload });

            setIsProcessing(false);
            return response; 

        } catch (error) {
            console.error("Lỗi trong useProductUpdate:", error);
            setIsProcessing(false);
            setUpdateError(error);
            throw error;
        }
    };

    return {
        updateProductProcess,
        isProcessing,
        updateError
    };
};