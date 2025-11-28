import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import productAddApi from "@apis/admin/product/productAddApi";
import { isPositiveNumber } from "@utils/validators";
import { paths } from "@routes/paths";

// --- STATE ---
const INITIAL_STATE = {
    ProductId: "",
    ProductName: "",
    ProductKind: "",  
    Price: "",
    Sale: "",
    Detail: "",

    Sizes: "40",
    Inventory: ""
};

export const useProductAdd = () => {
    const navigate = useNavigate();

    // State
    const [product, setProduct] = useState(INITIAL_STATE);
    const [selectedImageFile, setSelectedImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [isSaving, setIsSaving] = useState(false);
    const [addError, setAddError] = useState(null);

    // --- HANDLERS ---
    const handleChange = (e) => {
        const { name, value } = e.target;
        setProduct(prev => ({ ...prev, [name]: value }));
    };

    const handleFile = (file) => {
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                toast.error("File quá lớn (>5MB)!");
                return;
            }
            setSelectedImageFile(file);
            setImagePreview(URL.createObjectURL(file));
        } else {
            setSelectedImageFile(null);
            setImagePreview(null);
        }
    };

    const handleRemoveImage = (e) => {
        if (e) e.stopPropagation();
        setSelectedImageFile(null);
        setImagePreview(null);
    };

    const validateForm = () => {
        if (!product.ProductId?.trim()) return toast.error("Thiếu mã sản phẩm!") && false;
        if (!product.ProductName?.trim()) return toast.error("Thiếu tên sản phẩm!") && false;
        if (!product.ProductKind) return toast.error("Chưa chọn loại sản phẩm!") && false;
        if (!isPositiveNumber(product.Price)) return toast.error("Giá phải > 0!") && false;
        if (!isPositiveNumber(product.Inventory)) return toast.error("Tồn kho phải > 0!") && false;
        if (!selectedImageFile) return toast.error("Chưa có ảnh!") && false;
        return true;
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setAddError(null);

        if (!validateForm()) return;

        setIsSaving(true);

        try {
            let imageUrls = [];

            // Upload ảnh
            if (selectedImageFile) {
                const formDataImage = new FormData();
                formDataImage.append("files", selectedImageFile);

                try {
                    const uploadRes = await productAddApi.uploadImage(formDataImage);
                    console.log("Response từ server:", uploadRes); 

                    if (uploadRes && uploadRes.data.imageUrls) {
                        imageUrls = uploadRes.data.imageUrls;
                    } else {
                        throw new Error("Không lấy được đường dẫn ảnh từ phản hồi server");
                    }
                } catch (uploadErr) {
                    console.error("Lỗi upload:", uploadErr);
                    toast.error("Lỗi upload ảnh: " + (uploadErr.message || "Không xác định"));
                    setIsSaving(false);
                    return;
                }
            }

            // Tạo DTO
            const createProductDto = {
                ProductId: product.ProductId,
                ProductName: product.ProductName,
                ProductKind: product.ProductKind,
                Price: Number(product.Price),
                Sale: product.Sale || "",
                Detail: product.Detail || "",
                ImageUrls: imageUrls,
                Sizes: [
                    {
                        Sizes: product.Sizes,
                        Inventory: Number(product.Inventory)
                    }
                ]
            };

            await productAddApi.create(createProductDto);

            toast.success("Thêm sản phẩm thành công!");
            setTimeout(() => navigate(`/admin${paths.ADMIN_PRODUCTS}`), 1500);

        } catch (err) {
            console.error("Lỗi:", err);
            const errorMsg = err.response?.data?.message || err.message || "Lỗi server";
            setAddError(errorMsg);
            toast.error(`Lỗi: ${errorMsg}`);
        } finally {
            setIsSaving(false);
        }
    };

    return {
        product,
        imagePreview,
        isSaving,
        addError,
        handleChange,
        handleFile,
        handleRemoveImage,
        handleSave,
    };
};