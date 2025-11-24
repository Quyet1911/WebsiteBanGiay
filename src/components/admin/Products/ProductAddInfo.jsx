import React from 'react';
import { FaCircleInfo,FaDongSign } from "@icons/index"; 

/**
 * Component render các trường input cho thông tin sản phẩm MỚI.
 * (Dựa trên ProductFixInfo.jsx và hình ảnh)
 */
function ProductAddInfo({ product, handleChange, addError }) {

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
                    Thêm thông tin sản phẩm
                </h5>

                {/* Hiển thị lỗi nếu có */}
                {addError && (
                    <div className="alert alert-danger">
                        <strong>Lỗi khi thêm:</strong> {addError.toString()}
                    </div>
                )}

                {/* Mã sản phẩm (Trường mới dựa trên hình) */}
                <div className="mb-3">
                    <label className="form-label text-muted">Mã sản phẩm</label>
                    <input
                        type="text"
                        className="form-control"
                        name="productId" // Tên state là 'productId'
                        value={product.productId || ""}
                        onChange={handleChange}
                        placeholder="Ví dụ: NK001"
                        required
                    />
                </div>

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
                            min="0"
                            onKeyDown={preventNegativeInput}
                        />
                        <span className="input-group-text"><FaDongSign/></span>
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
                        min="0"
                        onKeyDown={preventNegativeInput}
                    />
                </div>

                {/* Size và Sale */}
                <div className="row mb-3">
                    <div className="col-6">
                        <label className="form-label text-muted">Size</label>
                        <select
                            className="form-select"
                            name="size"
                            value={product.size || "40"} // Mặc định là 40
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
    );
}

export default ProductAddInfo;