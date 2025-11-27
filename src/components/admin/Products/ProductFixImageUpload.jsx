import React, { useRef } from 'react';
import { FaImage, FaUpload, FaTimes } from "react-icons/fa";
// 1. Import BASE_URL
import { BASE_URL } from "../../../constants/apiEndpoints";

function ProductFixImageUpload({
    productImage,
    handleFile,
    onRemoveImage,
    isSaving,
    fileInputRef
}) {
    // 2. Hàm xử lý hiển thị ảnh
    const getImageUrl = (imgUrl) => {
        if (!imgUrl) return '';
        if (imgUrl.startsWith('blob:') || imgUrl.startsWith('http')) return imgUrl;

        const cleanBase = BASE_URL.replace(/\/+$/, '');
        const cleanPath = imgUrl.replace(/^\/+/, '');
        return `${cleanBase}/${cleanPath}`;
    };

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

    return (
        <div className="card shadow-sm border-0 rounded-4 h-100 d-flex flex-column">
            <div className="card-body p-4 d-flex flex-column">
                <h5 className="card-title mb-3 d-flex align-items-center fw-bold">
                    <FaImage className="me-2 text-dark" />
                    Hình ảnh sản phẩm
                </h5>
                <div
                    className={`border border-2 rounded-4 p-3 text-center flex-grow-1 d-flex flex-column justify-content-center align-items-center position-relative ${productImage ? '' : 'border-dashed'}`}
                    style={{ backgroundColor: "#f9f9f9", cursor: "pointer" }}
                    onClick={handleAreaClick}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                >
                    {productImage ? (
                        <>
                            <img
                                // 3. Sử dụng hàm getImageUrl ở đây
                                src={getImageUrl(productImage)}
                                alt="Preview"
                                className="img-fluid rounded"
                                style={{ maxHeight: '200px', objectFit: 'contain' }}
                            />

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
                        <>
                            <FaUpload className="text-secondary mb-2" style={{ fontSize: '2.5rem' }} />
                            <p className="mb-1 text-muted">Kéo & Thả ảnh vào đây hoặc nhấn để chọn ảnh</p>
                            <small className="text-secondary">Hỗ trợ ảnh JPG, PNG, GIF. Kích thước tối đa 5 MB</small>
                        </>
                    )}

                    <input
                        type="file"
                        className="d-none"
                        ref={fileInputRef}
                        onChange={handleFileInputChange}
                        accept="image/jpeg,image/png,image/gif"
                    />
                </div>
            </div>
            <div className="p-4 pt-0">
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
    );
}

export default ProductFixImageUpload;