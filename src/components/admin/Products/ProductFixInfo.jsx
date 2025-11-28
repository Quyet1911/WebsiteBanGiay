import React, { useState } from 'react';
// Import icon
import { FaCircleInfo, FaDongSign } from "@icons/index";
import { FaBoxOpen } from "react-icons/fa"; // Import trực tiếp để tránh lỗi icon

function ProductFixInfo({ product, handleChange, handleSizeChange, updateError }) {

    const STANDARD_SIZES = ["35", "36", "37", "38", "39", "40", "41", "42", "43", "44", "45"];

    const [selectedViewSize, setSelectedViewSize] = useState("40");

    const currentSizeData = product.sizes?.find(s => s.sizes === selectedViewSize);
    const currentInventory = currentSizeData ? currentSizeData.inventory : 0;

    const preventNegativeInput = (e) => {
        if (["-", "e", "E", "+"].includes(e.key)) {
            e.preventDefault();
        }
    };

    return (
        <div className="card shadow-sm border-0 rounded-4 h-100">
            <div className="card-body p-4">
                <h5 className="card-title mb-4 d-flex align-items-center fw-bold">
                    <FaCircleInfo className="me-2 text-dark" />
                    Thông tin sản phẩm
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
                    <select
                        className="form-select"
                        name="productKind"
                        value={product.productKind || ""}
                        onChange={handleChange}
                        required
                    >
                        <option value="">-- Chọn danh mục --</option>
                        <option value="Giày nam">Giày nam</option>
                        <option value="Giày nữ">Giày nữ</option>
                        <option value="Dép/Sandal">Dép/Sandal</option>
                    </select>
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
                            min="0"
                            onKeyDown={preventNegativeInput}
                        />
                        <span className='input-group-text'><FaDongSign /></span>
                    </div>
                </div>

                {/* Quản lý Size và Tồn kho */}
                <div className="row mb-3">
                    {/* Chọn Size */}
                    <div className="col-md-6">
                        <label className="form-label small text-secondary">Chọn Size</label>
                        <select
                            className="form-select"
                            value={selectedViewSize}
                            onChange={(e) => setSelectedViewSize(e.target.value)}
                        >
                            {STANDARD_SIZES.map(size => (
                                <option key={size} value={size}>Size {size}</option>
                            ))}
                        </select>
                    </div>

                    {/* Nhập tồn kho cho size*/}
                    <div className="col-md-6">
                        <label className="form-label small text-secondary">Tồn kho (Size {selectedViewSize})</label>
                        <div className="input-group">
                            <span className="input-group-text bg-light"><FaBoxOpen /></span>
                            <input
                                type="number"
                                className="form-control"
                                value={currentInventory}
                                onChange={(e) => handleSizeChange(selectedViewSize, e.target.value)}
                                min="0"
                                onKeyDown={preventNegativeInput}
                            />
                        </div>
                    </div>
                </div>

                {/* Sale */}
                <div className="mb-3">
                    <label className="form-label text-muted">Giảm giá (%)</label>
                    <div className="input-group">
                        <input
                            type="number"
                            className="form-control"
                            name="sale"
                            value={product.sale || ""}
                            onChange={handleChange}
                            placeholder="Ví dụ: 10"
                            min={0}
                        />
                        <span className="input-group-text">%</span>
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
    );
}

export default ProductFixInfo;