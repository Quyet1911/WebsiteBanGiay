import { useState, useEffect } from "react";
import { useFetch } from "@hooks/useFetch";
import { useNavigate } from "react-router-dom";
import productFixApi from "@apis/admin/product/productFixApi";
import { toast } from "react-toastify";
import { isPositiveNumber } from "@utils/validators";
import { paths } from "@routes/paths";

export const useProductFix = (id) => {
    const navigate = useNavigate();
    const [isSaving, setIsSaving] = useState(false);

    // --- 1. LOGIC LẤY DỮ LIỆU (FETCH) ---
    const fetcher = () => {
        if (!id) return Promise.resolve(null);
        return productFixApi.getById(id);
    };

    const { data: initialProduct, loading, error, refetch } = useFetch(fetcher, [id]);

    // --- 2. LOGIC QUẢN LÝ STATE FORM ---
    const [product, setProduct] = useState({});
    const [selectedImageFile, setSelectedImageFile] = useState(null);

    useEffect(() => {
        if (initialProduct) {
            // Backend trả về mảng ProductImages
            const mainImage = initialProduct.productImages && initialProduct.productImages.length > 0
                ? initialProduct.productImages[0].imageUrl
                : initialProduct.image;

            setProduct({
                productId: initialProduct.productId,
                productName: initialProduct.productName,
                productKind: initialProduct.productKind,
                price: initialProduct.price,
                quantitySell: initialProduct.quantitySell,
                sale: initialProduct.sale
                    ? initialProduct.sale.replace("%", "").trim()
                    : "",
                detail: initialProduct.detail || "",
                sizes: initialProduct.sizes || [],
                image: mainImage,
            });
            setSelectedImageFile(null);
        }
    }, [initialProduct]);

    // --- 3. CÁC HANDLERS (XỬ LÝ SỰ KIỆN) ---

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProduct(prev => ({ ...prev, [name]: value }));
    };

    const handleSizeChange = (sizeStr, newInventory) => {
        setProduct(prev => {
            const currentSizes = prev.sizes ? [...prev.sizes] : [];
            const existingIndex = currentSizes.findIndex(s => s.sizes === sizeStr);

            if (existingIndex > -1) {
                currentSizes[existingIndex] = {
                    ...currentSizes[existingIndex],
                    inventory: parseInt(newInventory) || 0
                };
            } else {
                currentSizes.push({
                    sizes: sizeStr,
                    inventory: parseInt(newInventory) || 0,
                    quantitySell: 0
                });
            }
            return { ...prev, sizes: currentSizes };
        });
    };

    const handleFile = (file) => {
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                toast.error("File quá lớn (>5MB)!");
                return;
            }
            setSelectedImageFile(file);
            setProduct(prev => ({ ...prev, image: URL.createObjectURL(file) }));
        }
    };

    const handleRemoveImage = (e) => {
        if (e) e.stopPropagation();
        setSelectedImageFile(null);
        setProduct(prev => ({ ...prev, image: null }));
    };

    // --- 4. HÀM SAVE ---
    const handleSave = async (e) => {
        e.preventDefault();

        // Validate
        if (!product.productName?.trim()) return toast.error("Thiếu tên sản phẩm!");
        if (!isPositiveNumber(product.price)) return toast.error("Giá phải > 0!");

        setIsSaving(true);

        try {
            let finalImageUrl = product.image;

            if (selectedImageFile) {
                const formDataImage = new FormData();
                formDataImage.append("files", selectedImageFile);

                try {
                    const uploadRes = await productFixApi.uploadImage(formDataImage);
                    if (uploadRes && uploadRes.data && uploadRes.data.imageUrls) {
                        finalImageUrl = uploadRes.data.imageUrls[0];
                    }
                } catch (uploadErr) {
                    console.error("Lỗi upload:", uploadErr);
                    toast.error("Không thể upload ảnh mới. Vui lòng thử lại.");
                    setIsSaving(false);
                    return;
                }
            }

            if (!finalImageUrl) {
                toast.error("Sản phẩm cần ít nhất 1 hình ảnh!");
                setIsSaving(false);
                return;
            }

            const updateDto = {
                ProductId: product.productId,
                ProductName: product.productName,
                ProductKind: product.productKind,
                Price: Number(product.price),
                Sale: product.sale || "",
                Detail: product.detail || "",
                ImageUrls: [finalImageUrl],
                Sizes: product.sizes.map(s => ({
                    Sizes: s.sizes,
                    Inventory: Number(s.inventory)
                }))
            };

            // Gọi API Update
            await productFixApi.update({ id, data: updateDto });

            toast.success("Cập nhật sản phẩm thành công!");

            setTimeout(() => navigate(paths.ADMIN_PRODUCTS), 1500);

        } catch (err) {
            console.error("Lỗi cập nhật:", err);
            const msg = err.response?.data?.message || err.message || "Lỗi server";
            toast.error(`Cập nhật thất bại: ${msg}`);
        } finally {
            setIsSaving(false);
        }
    };

    return {
        product,
        selectedImageFile,
        loading,
        error,
        isSaving,
        handleChange,
        handleSizeChange,
        handleFile,
        handleRemoveImage,
        handleSave,
        refetch,
    };
};