import React from 'react';
import { FaCircleInfo, FaDongSign } from "@icons/index";

function ProductAddInfo({ product, handleChange, addError }) {

    const preventNegativeInput = (e) => {
        if (["-", "e", "E", "+"].includes(e.key)) {
            e.preventDefault();
        }
    };

    const sizeOptions = Array.from({ length: 11 }, (_, i) => 35 + i);

    return (
        <div className="card shadow-sm border-0 rounded-4 h-100">
            <div className="card-body p-4">
                <h5 className="card-title mb-4 d-flex align-items-center fw-bold">
                    <FaCircleInfo className="me-2 text-dark" />
                    Thêm thông tin sản phẩm
                </h5>

                {addError && (
                    <div className="alert alert-danger">
                        <strong>Lỗi:</strong> {addError.toString()}
                    </div>
                )}

                {/* Mã sản phẩm (ProductId) */}
                <div className="mb-3">
                    <label className="form-label text-muted">Mã sản phẩm</label>
                    <input
                        type="text"
                        className="form-control"
                        name="ProductId"
                        value={product.ProductId || ""}
                        onChange={handleChange}
                        placeholder="Ví dụ: NK001"
                        required
                    />
                </div>

                {/* Tên sản phẩm (ProductName) */}
                <div className="mb-3">
                    <label className="form-label text-muted">Tên sản phẩm</label>
                    <input
                        type="text"
                        className="form-control"
                        name="ProductName"
                        value={product.ProductName || ""}
                        onChange={handleChange}
                        required
                    />
                </div>

                {/* Danh mục (ProductKind) - HARDCODED OPTION */}
                <div className="mb-3">
                    <label className="form-label text-muted">Danh mục / Loại</label>
                    <select
                        className="form-select"
                        name="ProductKind"
                        value={product.ProductKind || ""}
                        onChange={handleChange}
                        required
                    >
                        <option value="">-- Chọn loại sản phẩm --</option>
                        <option value="Giày nam">Giày nam</option>
                        <option value="Giày nữ">Giày nữ</option>
                        <option value="Dép/Sandal">Dép/Sandal</option>
                    </select>
                </div>

                {/* Giá sản phẩm (Price) */}
                <div className="mb-3">
                    <label className="form-label text-muted">Giá sản phẩm</label>
                    <div className="input-group">
                        <input
                            type="number"
                            className="form-control"
                            name="Price"
                            value={product.Price || ""}
                            onChange={handleChange}
                            required
                            min="0"
                            onKeyDown={preventNegativeInput}
                        />
                        <span className="input-group-text"><FaDongSign /></span>
                    </div>
                </div>

                {/* Tồn kho (Inventory) */}
                <div className="mb-3">
                    <label className="form-label text-muted">Tồn kho</label>
                    <input
                        type="number"
                        className="form-control"
                        name="Inventory"
                        value={product.Inventory || ""}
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
                            name="Size"
                            value={product.Size || "40"}
                            onChange={handleChange}
                        >
                            {sizeOptions.map((size) => (
                                <option key={size} value={size}>
                                    {size}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="col-6">
                        <label className="form-label text-muted">Sale</label>
                        <input
                            type="text"
                            className="form-control"
                            name="Sale"
                            value={product.Sale || ""}
                            onChange={handleChange}
                            placeholder="Ví dụ: 10%"
                        />
                    </div>
                </div>

                {/* Mô tả (Detail) */}
                <div className="mb-3">
                    <label className="form-label text-muted">Mô tả sản phẩm</label>
                    <textarea
                        className="form-control"
                        name="Detail"
                        rows="4"
                        value={product.Detail || ""}
                        onChange={handleChange}
                    />
                </div>
            </div>
        </div>
    );
}

export default ProductAddInfo;