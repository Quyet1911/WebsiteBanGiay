import { useState } from "react";

import productAddApi from "@apis/admin/product/productAddApi";

export const useProductAdd = () => {
    const [isSaving, setIsSaving] = useState(false);
    const [addError, setAddError] = useState(null);

    const addProduct = async ({ product, selectedImageFile }) => {
        setIsSaving(true);
        setAddError(null);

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
            formData.append("ImageFile", selectedImageFile);
        }

        // 2. Gọi API thông qua file api đã import
        try {
            await productAddApi.create(formData);
        } catch (err) {
            console.error("Lỗi từ useProductAdd:", err);
            const errorData = err.response?.data?.message || err.response?.data || err.message;
            setAddError(errorData);
            throw err; // Ném lỗi ra để component cha (ProductAdd) xử lý
        } finally {
            setIsSaving(false);
        }
    };

    return { addProduct, isSaving, addError };
};