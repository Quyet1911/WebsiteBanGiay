import { useState } from 'react';
import productFixApi from "@apis/admin/product/productFixApi";

export const useProductUpdate = () => {
    const [isProcessing, setIsProcessing] = useState(false);
    const [updateError, setUpdateError] = useState(null);

    const updateProductProcess = async (id, productData, imageFile) => {
        setIsProcessing(true);
        setUpdateError(null);

        try {
            let finalImageUrl = productData.image;

            // Upload ảnh mới 
            if (imageFile) {
                const formData = new FormData();
                formData.append("files", imageFile);

                const uploadRes = await productFixApi.uploadImage(formData);

                if (uploadRes && uploadRes.data.imageUrls && uploadRes.data.imageUrls.length > 0) {
                    finalImageUrl = uploadRes.data.imageUrls[0];
                }
            }

            const toSaleString = (rawSale) => {
                if (rawSale === null || rawSale === undefined) return "";
                const trimmed = String(rawSale).replace("%", "").trim();
                if (trimmed === "") return "";
                return `${trimmed}%`;
            };

            const saleString = toSaleString(productData.sale);

            // Chuẩn bị dữ liệu JSON
            const payload = {
                productId: id,
                productName: productData.productName,
                productKind: productData.productKind,
                price: Number(productData.price),
                sale: saleString,
                detail: productData.detail,
                imageUrls: finalImageUrl ? [finalImageUrl] : [],
                sizes: productData.sizes || [],
                inventory: productData.sizes.inventory
            };

            // Gọi API Update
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