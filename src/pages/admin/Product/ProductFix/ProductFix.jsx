import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useProductFix } from "@hooks/admin/products/useProductFix";
// Xóa useUpdate và import hook mới
import { useProductUpdate } from "@hooks/admin/products/useProductUpdate";
import styles from "./ProductFix.module.css";


import ProductFixInfo from "@components/admin/Products/ProductFixInfo";
import ProductFixImageUpload from "@components/admin/Products//ProductFixImageUpload";
import ProductFixConfirmModal from "@components/admin/Products//ProductFixConfirmModal";
import 
Toast from "@components/Toast";

function ProductFix() {
    const { id } = useParams();
    const navigate = useNavigate();
    const fileInputRef = useRef(null);

    // --- STATE ---
    const [product, setProduct] = useState({});
    const [selectedImageFile, setSelectedImageFile] = useState(null);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [toastRendered, setToastRendered] = useState(false);
    const [toastVisible, setToastVisible] = useState(false);

    // --- HOOKS ---
    const {
        productFix: initialProduct,
        loading,
        error,
        refetch: refetchProduct
    } = useProductFix(id);

    // Thay thế useUpdate bằng useProductUpdate
    const {
        updateProduct,
        isSaving,
        updateError
    } = useProductUpdate();

    // --- EFFECTS ---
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
                size: initialProduct.size,
                image: initialProduct.image,
            });
            setSelectedImageFile(null);
        }
    }, [initialProduct, id]);

    // --- HANDLERS ---
    const handleChange = (e) => {
        const { name, value } = e.target;
        setProduct(prev => ({ ...prev, [name]: value }));
    };

    const handleFile = (file) => {
        if (file && file.type.startsWith("image/") && file.size <= 5 * 1024 * 1024) {
            setSelectedImageFile(file);
            setProduct(prev => ({ ...prev, image: URL.createObjectURL(file) }));
        } else {
            alert("Vui lòng chọn một file ảnh (JPG, PNG, GIF) và kích thước không quá 5MB.");
            setSelectedImageFile(null);
            setProduct(prev => ({ ...prev, image: initialProduct?.image || null }));
        }
    };

    const handleRemoveImage = (e) => {
        e.stopPropagation();
        setSelectedImageFile(null);
        setProduct(prev => ({ ...prev, image: null }));
    };

    const handleSave = (e) => {
        e.preventDefault();
        setShowConfirmModal(true);
    };

    // --- Hàm handleConfirmSave đã được làm gọn ---
    const handleConfirmSave = async () => {
        setShowConfirmModal(false);

        try {
            // Chỉ cần gọi hàm từ hook
            await updateProduct({
                id: id,
                product: product,
                selectedImageFile: selectedImageFile,
                initialProductImage: initialProduct?.image
            });

            // Xử lý khi thành công (logic UI)
            console.log("Cập nhật thành công!");
            setToastRendered(true);
            refetchProduct();

            setTimeout(() => setToastVisible(true), 50);
            setTimeout(() => setToastVisible(false), 2500);
            setTimeout(() => {
                setToastRendered(false);
                navigate(`/admin/products/${id}`);
            }, 3000);

        } catch (err) {
            // Xử lý khi thất bại (logic UI)
            console.error("Lỗi khi cập nhật sản phẩm:", err.response?.data || err.message);
            alert(`Lỗi khi cập nhật sản phẩm: ${err.response?.data?.message || err.message || "Lỗi không xác định"}`);
        }
    };

    // --- RENDER LOGIC ---
    if (loading) {
        return (
            <div className="p-4">
                <h1 className={styles.productTitle}>Sản phẩm</h1>
                <p className="text-center text-primary mt-5">Đang tải chi tiết sản phẩm...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-4">
                <h1 className={styles.productTitle}>Sản phẩm</h1>
                <p className="text-center text-danger mt-5">Lỗi tải dữ liệu: {error}</p>
            </div>
        );
    }

    if (!initialProduct) {
        return (
            <div className="p-4">
                <h1 className={styles.productTitle}>Sản phẩm</h1>
                <p className="text-center text-muted mt-5">Không tìm thấy sản phẩm với ID: {id}</p>
                <div className="d-flex justify-content-center mt-4">
                    <button className="btn btn-secondary rounded-5" onClick={() => navigate(-1)}>
                        Quay lại
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="p-1">
            <h1 className={styles.productTitle}>Sản phẩm</h1>

            <form onSubmit={handleSave} className="row g-4">
                {/* === CỘT BÊN TRÁI: THÔNG TIN SẢN PHẨM === */}
                <div className="col-lg-7">
                    <ProductFixInfo
                        product={product}
                        handleChange={handleChange}
                        updateError="Vui lòng thử lại sau."
                    />
                </div>

                {/* === CỘT BÊN PHẢI: HÌNH ẢNH VÀ NÚT LƯU === */}
                <div className="col-lg-5">
                    <ProductFixImageUpload
                        productImage={product.image}
                        handleFile={handleFile}
                        onRemoveImage={handleRemoveImage}
                        isSaving={isSaving}
                        fileInputRef={fileInputRef}
                    />
                </div>
            </form>

            {/* Nút Quay Lại */}
            <div className="d-flex justify-content-end mt-4">
                <button className="btn btn-secondary rounded-5" onClick={() => navigate(-1)}>
                    Quay lại
                </button>
            </div>

            {/* === MODAL XÁC NHẬN === */}
            <ProductFixConfirmModal
                show={showConfirmModal}
                onClose={() => setShowConfirmModal(false)}
                onConfirm={handleConfirmSave}
                isSaving={isSaving}
                productName={product.productName}
            />

            {/* === TOAST THÀNH CÔNG === */}
            {toastRendered && (
                <Toast
                    show={toastVisible}
                    message="Sửa sản phẩm thành công!"
                />
            )}
        </div>
    );
}

export default ProductFix;