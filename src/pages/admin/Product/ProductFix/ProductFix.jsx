import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useProductFix } from "../../../../hooks/products/useProductFix";
// 1. IMPORT HOOK useUpdate ĐÃ TÙY CHỈNH
import { useUpdate } from "../../../../hooks/useUpdate";
import { FaImage, FaInfoCircle, FaUpload, FaTimes } from "react-icons/fa";
import styles from "./ProductFix.module.css";

function ProductFix() {
    const { id } = useParams();
    const navigate = useNavigate();

    // Hook để *lấy* dữ liệu (useFetch)
    const {
        productFix: initialProduct,
        loading, // loading này là của việc LẤY dữ liệu
        error,   // error này là của việc LẤY dữ liệu
        refetch: refetchProduct
    } = useProductFix(id);

    // 2. SỬ DỤNG HOOK useUpdate
    // Giả định endpoint API của bạn là "/api/Products"
    // (Chúng ta suy ra điều này từ file `productFixApi.js`)
    const {
        updateData,
        loading: isSaving,    // Đổi tên 'loading' thành 'isSaving' để khớp code
        error: updateError  // Đặt tên 'error' mới để tránh xung đột
    } = useUpdate("/api/Products");
    // ----------------------------------------------------

    const [product, setProduct] = useState({});
    const [selectedImageFile, setSelectedImageFile] = useState(null);
    const fileInputRef = useRef(null);

    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [toastRendered, setToastRendered] = useState(false);
    const [toastVisible, setToastVisible] = useState(false);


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

    /**
    Xử lý thay đổi input
     */
    const handleChange = (e) => {
        const { name, value } = e.target;
        setProduct(prev => ({ ...prev, [name]: value }));
    };

    /**
     * Xử lý file ảnh khi chọn từ input hoặc kéo thả
     */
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

    // --- Logic Kéo thả và Chọn file (Giữ nguyên) ---
    const handleAreaClick = () => fileInputRef.current.click();
    const handleDragOver = (e) => e.preventDefault();
    const handleDragLeave = (e) => e.preventDefault();
    const handleDrop = (e) => {
        e.preventDefault();
        const file = e.dataTransfer.files[0];
        handleFile(file);
    };
    const handleFileInputChange = (e) => {
        const file = e.target.files[0];
        handleFile(file);
    };
    const handleRemoveImage = (e) => {
        e.stopPropagation();
        setSelectedImageFile(null);
        setProduct(prev => ({ ...prev, image: null }));
    };
    // --- End Logic Kéo thả và Chọn file ---
    
    const handleConfirmSave = async () => {
        setShowConfirmModal(false);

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

        } else if (!product.image && initialProduct.image) {
            formData.append("DeleteExistingImage", "true");
        }

        try {
            await updateData(id, formData, "PUT");

            // Logic xử lý khi thành công (giữ nguyên)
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
            console.error("Lỗi khi cập nhật sản phẩm:", err.response?.data || err.message);
            alert(`Lỗi khi cập nhật sản phẩm: ${err.response?.data?.message || err.message || "Lỗi không xác định"}`);
        }
    };

    /**
     * HÀM HIỂN THỊ MODAL (Giữ nguyên)
     */
    const handleSave = (e) => {
        e.preventDefault();
        setShowConfirmModal(true);
    };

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
                    <div className="card shadow-sm border-0 rounded-4 h-100">
                        <div className="card-body p-4">
                            <h5 className="card-title mb-4 d-flex align-items-center fw-bold">
                                <FaInfoCircle className="me-2 text-dark" />
                                Thêm thông tin sản phẩm
                            </h5>

                            {updateError && (
                                <div className="alert alert-danger">
                                    <strong>Lỗi cập nhật:</strong> {updateError.toString()}
                                </div>
                            )}


                            {/* Tên sản phẩm */}
                            <div className="mb-3">
                                <label className="form-label text-muted">Tên sản phẩm</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="productName"
                                    value={product.productName || ""}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            {/* Danh mục */}
                            <div className="mb-3">
                                <label className="form-label text-muted">Danh mục</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="productKind"
                                    value={product.productKind || ""}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            {/* Giá sản phẩm */}
                            <div className="mb-3">
                                <label className="form-label text-muted">Giá sản phẩm</label>
                                <div className="input-group">
                                    <input
                                        type="number"
                                        className="form-control"
                                        name="price"
                                        value={product.price || ""}
                                        onChange={handleChange}
                                        required
                                    />
                                    <span className="input-group-text">$</span>
                                </div>
                            </div>

                            {/* Tồn kho */}
                            <div className="mb-3">
                                <label className="form-label text-muted">Tồn kho</label>
                                <input
                                    type="number"
                                    className="form-control"
                                    name="quantitySell"
                                    value={product.quantitySell || ""}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            {/* Size và Sale (Dùng flex để đặt cạnh nhau) */}
                            <div className="row mb-3">
                                <div className="col-6">
                                    <label className="form-label text-muted">Size</label>
                                    <select
                                        className="form-select"
                                        name="size"
                                        value={product.size || ""}
                                        onChange={handleChange}
                                    >
                                        <option value="40">40</option>
                                        <option value="41">41</option>
                                        <option value="42">42</option>
                                    </select>
                                </div>
                                <div className="col-6">
                                    <label className="form-label text-muted">Sale</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="sale"
                                        value={product.sale || ""}
                                        onChange={handleChange}
                                        placeholder="Ví dụ: 10%"
                                    />
                                </div>
                            </div>

                            {/* Mô tả sản phẩm */}
                            <div className="mb-3">
                                <label className="form-label text-muted">Mô tả sản phẩm</label>
                                <textarea
                                    className="form-control"
                                    name="detail"
                                    rows="4"
                                    value={product.detail || ""}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* === CỘT BÊN PHẢẢI: HÌNH ẢNH VÀ NÚT LƯU === */}
                <div className="col-lg-5">
                    <div className="card shadow-sm border-0 rounded-4 h-100 d-flex flex-column">
                        <div className="card-body p-4 d-flex flex-column">
                            <h5 className="card-title mb-3 d-flex align-items-center fw-bold">
                                <FaImage className="me-2 text-dark" />
                                Hình ảnh sản phẩm
                            </h5>

                            {/* ... (Khu vực tải ảnh giữ nguyên) ... */}
                            <div
                                className={`border border-2 rounded-4 p-3 text-center flex-grow-1 d-flex flex-column justify-content-center align-items-center position-relative ${selectedImageFile || product.image ? '' : 'border-dashed'}`}
                                style={{ backgroundColor: "#f9f9f9", cursor: "pointer" }}
                                onClick={handleAreaClick}
                                onDragOver={handleDragOver}
                                onDragLeave={handleDragLeave}
                                onDrop={handleDrop}
                            >
                                {/* Hiển thị ảnh preview nếu có (dùng product.image đã được cập nhật URL) */}
                                {product.image ? (
                                    <>
                                        <img
                                            src={product.image}
                                            alt="Preview"
                                            className="img-fluid rounded"
                                            style={{ maxHeight: '200px', objectFit: 'contain' }}
                                        />
                                        {/* Nút xóa ảnh */}
                                        <button
                                            type="button"
                                            className="btn btn-sm btn-danger rounded-circle position-absolute top-0 end-0 m-2"
                                            onClick={handleRemoveImage}
                                            style={{ zIndex: 10 }}
                                        >
                                            <FaTimes />
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <FaUpload className="text-secondary mb-2" style={{ fontSize: '2.5rem' }} />
                                        <p className="mb-1 text-muted">Kéo & Thả ảnh vào đây hoặc nhấn để chọn ảnh</p>
                                        <small className="text-secondary">Hỗ trợ ảnh JPG, PNG, GIF. Kích thước tối đa 5 MB</small>
                                    </>
                                )}

                                {/* Input file ẩn */}
                                <input
                                    type="file"
                                    className="d-none"
                                    ref={fileInputRef}
                                    onChange={handleFileInputChange}
                                    accept="image/jpeg,image/png,image/gif"
                                />
                            </div>
                        </div>

                        {/* Nút Sửa Sản Phẩm (Nằm ở cuối thẻ) */}
                        <div className="p-4 pt-0">
                            {/* 6. CÁC TRƯỜNG 'disabled' VÀ TEXT NÚT
                               GIỜ ĐÃ LIÊN KẾT VỚI 'isSaving' TỪ HOOK 'useUpdate' */}
                            <button
                                type="submit"
                                className="btn btn-warning w-100 fw-bold py-3 rounded-4"
                                style={{ backgroundColor: "#FFC632", border: "none", color: "#212529" }}
                                disabled={isSaving}
                            >
                                {isSaving ? 'Đang lưu...' : 'Sửa sản phẩm'}
                            </button>
                        </div>
                    </div>
                </div>
            </form>

            {/* Nút Quay Lại */}
            <div className="d-flex justify-content-end mt-4">
                <button className="btn btn-secondary rounded-5" onClick={() => navigate(-1)}>
                    Quay lại
                </button>
            </div>

            {/* === MODAL XÁC NHẬN (Giữ nguyên, 'isSaving' đã được liên kết) === */}
            {showConfirmModal && (
                <div
                    className="fade show d-flex justify-content-center align-items-center"
                    style={{ backgroundColor: 'rgba(0,0,0,0.5)', position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 1050 }}
                    onClick={() => setShowConfirmModal(false)}
                >
                    <div
                        className="modal-dialog modal-sm"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="bg-light modal-content p-4 rounded-4 shadow-lg text-center">
                            <h5 className="modal-title fw-bold mb-3">Xác nhận cập nhật sản phẩm</h5>
                            <p className="mb-4 text-muted">Bạn có muốn lưu các thay đổi này và cập nhật thông tin cho sản phẩm **{product.productName}** không?</p>
                            <div className="d-flex justify-content-center gap-3">
                                <button
                                    type="button"
                                    className="btn btn-sm fw-bold rounded-4 px-4"
                                    style={{ backgroundColor: '#FFC632', color: '#212529', border: 'none' }}
                                    onClick={handleConfirmSave}
                                    disabled={isSaving} // <-- Đã tự động liên kết
                                >
                                    {isSaving ? 'Đang Sửa...' : 'Sửa ngay'}
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-sm btn-secondary fw-bold rounded-4 px-4"
                                    style={{ backgroundColor: '#dc3545', color: 'white', border: 'none' }}
                                    onClick={() => setShowConfirmModal(false)}
                                >
                                    Hủy bỏ
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* === TOAST THÀNH CÔNG (Giữ nguyên) === */}
            {toastRendered && (
                <div
                    className="d-flex align-items-center px-4 py-2 position-fixed top-0 end-0 mt-3 me-3 shadow-lg text-nowrap"
                    role="alert"
                    style={{
                        zIndex: 1080,
                        transition: 'transform 0.5s ease-out',
                        transform: toastVisible ? 'translateX(0)' : 'translateX(110%)',
                        backgroundColor: '#FFC632',
                        color: '#212529',
                        fontSize: '1rem',
                        border: '1px solid #FFC632'
                    }}
                >
                    <span className="me-2" role="img" aria-label="success">⭐</span>
                    <strong className="fw-bold">Sửa sản phẩm thành công!</strong>
                </div>
            )}
        </div>
    );
}

export default ProductFix;