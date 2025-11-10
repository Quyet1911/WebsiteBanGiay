import React from 'react';
//
import { FaImage, FaUpload, FaTimes } from "react-icons/fa";

/**
 * Component render khu vực tải ảnh và nút Lưu (cho trang Thêm mới).
 * (Dựa trên ProductFixImageUpload.jsx)
 */
function ProductAddImage({
    productImage,
    handleFile,
    onRemoveImage,
    isSaving,
    fileInputRef
}) {

    // --- Logic Kéo thả và Chọn file ---
    //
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
    // ------------------------------------

    return (
        <div className="card shadow-sm border-0 rounded-4 h-100 d-flex flex-column">
            <div className="card-body p-4 d-flex flex-column">
                <h5 className="card-title mb-3 d-flex align-items-center fw-bold">
                    <FaImage className="me-2 text-dark" />
                    Hình ảnh sản phẩm
                </h5>

                {/* Khu vực tải ảnh */}
                <div
                    className={`border border-2 rounded-4 p-3 text-center flex-grow-1 d-flex flex-column justify-content-center align-items-center position-relative ${productImage ? '' : 'border-dashed'}`}
                    style={{ backgroundColor: "#f9f9f9", cursor: "pointer" }}
                    onClick={handleAreaClick}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                >
                    {/* Hiển thị ảnh preview nếu có */}
                    {productImage ? (
                        <>
                            <img
                                src={productImage}
                                alt="Preview"
                                className="img-fluid rounded"
                                style={{ maxHeight: '200px', objectFit: 'contain' }}
                            />
                            {/* Nút xóa ảnh */}
                            <button
                                type="button"
                                className="btn btn-sm btn-danger rounded-circle position-absolute top-0 end-0 m-2"
                                onClick={onRemoveImage}
                                style={{ zIndex: 10 }}
                            >
                                <FaTimes />
                            </button>
                        </>
                    ) : (
                        // Giao diện kéo thả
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

            {/* Nút Áp dụng (Thêm Sản Phẩm) */}
            <div className="p-4 pt-0">
                <button
                    type="submit"
                    className="btn btn-primary w-100 fw-bold py-3 rounded-4"
                    disabled={isSaving}
                >
                    {isSaving ? 'Đang lưu...' : 'Áp dụng'}
                </button>
            </div>
        </div>
    );
}

export default ProductAddImage;