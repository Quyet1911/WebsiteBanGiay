import React from 'react';
import { FaCircleInfo, FaDongSign } from "@icons/index";


function ProductFixInfo({ product, handleChange, updateError }) {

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
                            onKeyDown={preventNegativeInput} F
                        />
                        <span className='input-group-text'><FaDongSign /></span>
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
                    {/* <div className="col-6">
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
                    </div> */}
                    <div className="col-6">
                        <label className="form-label text-muted">Sale</label>
                        <div className="input-group">
                            <input
                                type="text"
                                className="form-control"
                                name="sale"
                                value={product.sale || ""}
                                onChange={handleChange}
                                placeholder="Ví dụ: 10"
                            />
                        </div>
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