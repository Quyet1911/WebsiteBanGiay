import { useState, useEffect } from "react";
import { useFetch } from "@hooks/useFetch";
import productFixApi from "@apis/admin/product/productFixApi";
import { toast } from "react-toastify";

export const useProductFix = (id) => {
    // --- 1. LOGIC LẤY DỮ LIỆU (FETCH) ---
    const fetcher = () => {
        if (!id) return Promise.resolve(null);
        return productFixApi.getById(id);
    };

    const { data: initialProduct, loading, error, refetch } = useFetch(fetcher, [id]);

    // --- 2. LOGIC QUẢN LÝ STATE FORM ---
    const [product, setProduct] = useState({});
    const [selectedImageFile, setSelectedImageFile] = useState(null);

    // Đồng bộ dữ liệu từ API vào State Form khi tải xong
    useEffect(() => {
        if (initialProduct) {
            setProduct({
                productId: initialProduct.productId,
                productName: initialProduct.productName,
                productKind: initialProduct.productKind,
                price: initialProduct.price,
                quantitySell: initialProduct.quantitySell,
                sale: initialProduct.sale,
                detail: initialProduct.detail,
                sizes: initialProduct.sizes || [],
                image: initialProduct.image,
            });
            setSelectedImageFile(null);
        }
    }, [initialProduct]);

    // --- 3. CÁC HANDLERS (XỬ LÝ SỰ KIỆN) ---
    
    // Xử lý thay đổi input text thông thường
    const handleChange = (e) => {
        const { name, value } = e.target;
        setProduct(prev => ({ ...prev, [name]: value }));
    };

    // Xử lý logic chọn Size và tồn kho
    const handleSizeChange = (sizeStr, newInventory) => {
        setProduct(prev => {
            const currentSizes = prev.sizes ? [...prev.sizes] : [];
            const existingIndex = currentSizes.findIndex(s => s.sizes === sizeStr);

            if (existingIndex > -1) {
                // Cập nhật size có sẵn
                currentSizes[existingIndex] = {
                    ...currentSizes[existingIndex],
                    inventory: parseInt(newInventory) || 0
                };
            } else {
                // Thêm size mới
                currentSizes.push({
                    sizes: sizeStr,
                    inventory: parseInt(newInventory) || 0,
                    quantitySell: 0
                });
            }
            return { ...prev, sizes: currentSizes };
        });
    };

    // Xử lý chọn ảnh
    const handleFile = (file) => {
        if (file && file.type.startsWith("image/") && file.size <= 5 * 1024 * 1024) {
            setSelectedImageFile(file);
            setProduct(prev => ({ ...prev, image: URL.createObjectURL(file) }));
        } else {
            toast.error("Vui lòng chọn ảnh (JPG, PNG, GIF) và kích thước < 5MB.");
            setSelectedImageFile(null);
            // Revert về ảnh cũ nếu có
            setProduct(prev => ({ ...prev, image: initialProduct?.image || null }));
        }
    };

    // Xử lý xóa ảnh
    const handleRemoveImage = (e) => {
        if (e) e.stopPropagation();
        setSelectedImageFile(null);
        setProduct(prev => ({ ...prev, image: null }));
    };

    return {
        // State
        product,
        selectedImageFile,
        loading,
        error,
        
        // Actions/Handlers
        handleChange,
        handleSizeChange,
        handleFile,
        handleRemoveImage,
        refetch,
    };
};