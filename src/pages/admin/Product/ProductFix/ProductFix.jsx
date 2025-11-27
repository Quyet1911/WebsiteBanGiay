import React, { useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Hooks
import { useProductFix } from "@hooks/admin/products/useProductFix";
import { useProductUpdate } from "@hooks/admin/products/useProductUpdate";

// Components
import styles from "./ProductFix.module.css";
import ProductFixInfo from "@components/admin/Products/ProductFixInfo";
import ProductFixImageUpload from "@components/admin/Products/ProductFixImageUpload";

function ProductFix() {
    const { id } = useParams();
    const navigate = useNavigate();
    const fileInputRef = useRef(null);

    // 1. Hook quản lý dữ liệu và form (Logic ProductFixInfo đã nằm ở đây)
    const {
        product,
        selectedImageFile,
        loading,
        error,
        handleChange,
        handleSizeChange,
        handleFile,
        handleRemoveImage
    } = useProductFix(id);

    // 2. Hook xử lý logic cập nhật (Logic Update đã nằm ở đây)
    const { updateProductProcess, isProcessing } = useProductUpdate();

    // --- XỬ LÝ LƯU (UI Flow) ---
    const handleSave = (e) => {
        e.preventDefault();

        Swal.fire({
            title: "Xác nhận cập nhật?",
            html: `Bạn có chắc muốn lưu thay đổi cho sản phẩm <br/><b>${product.productName}</b> không?`,
            icon: "question",
            showCancelButton: true,
            confirmButtonColor: "#FFC632",
            cancelButtonColor: "#6c757d",
            confirmButtonText: "Đồng ý, lưu lại!",
            cancelButtonText: "Hủy bỏ",
            customClass: { confirmButton: 'text-dark fw-bold' }
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    // Gọi hàm update từ hook useProductUpdate
                    await updateProductProcess(id, product, selectedImageFile);

                    toast.success("Cập nhật sản phẩm thành công!");
                    setTimeout(() => {
                        navigate(`/admin/products/${id}`);
                    }, 2000);

                } catch (err) {
                    toast.error(err.response?.data?.message || err.message || "Có lỗi xảy ra khi cập nhật.");
                }
            }
        });
    };

    // --- RENDER ---
    if (loading) return <div className="p-4 text-center">Đang tải...</div>;
    if (error) return <div className="p-4 text-center text-danger">{error}</div>;
    if (!product || !product.productId) return <div className="p-4 text-center">Không tìm thấy sản phẩm.</div>;

    return (
        <div className="p-1">
            <h1 className={styles.productTitle}>Sản phẩm : {product.productId}</h1>

            <form onSubmit={handleSave} className="row g-4">
                {/* Cột thông tin: Logic handlers đã được truyền từ hook */}
                <div className="col-lg-7">
                    <ProductFixInfo
                        product={product}
                        handleChange={handleChange}
                        handleSizeChange={handleSizeChange}
                        updateError={null}
                    />
                </div>

                {/* Cột hình ảnh: Logic handlers cũng từ hook */}
                <div className="col-lg-5">
                    <ProductFixImageUpload
                        productImage={product.image}
                        handleFile={handleFile}
                        onRemoveImage={handleRemoveImage}
                        isSaving={isProcessing}
                        fileInputRef={fileInputRef}
                    />
                </div>
            </form>

            <div className="d-flex justify-content-end mt-4">
                <button className="btn btn-secondary rounded-5" onClick={() => navigate(-1)}>
                    Quay lại
                </button>
            </div>
        </div>
    );
}

export default ProductFix;