import React from 'react';
import { Link } from "react-router-dom";

import { FaCircleInfo, TbCurrencyDong } from "@icons/index";

import { paths } from '@routes/paths';

const formatCurrency = (num) => {
    if (typeof num !== 'number') return '---';
    return num.toLocaleString('vi-VN');
};

const ProductInfoDetails = ({ product }) => {
    if (!product) return null;

    return (
        <div className="card shadow-sm border-0 rounded-4 h-100">
            <div className="card-body p-4 d-flex flex-column">
                <h5 className="card-title mb-3 d-flex align-items-center">
                    <FaCircleInfo className="me-2" />
                    Thông tin chung
                </h5>

                <hr />

                <dl className="row">
                    <dt className="col-sm-4 text-muted">ID Sản phẩm:</dt>
                    <dd className="col-sm-8">{product.productId || 'NH108KQ'}</dd>

                    <dt className="col-sm-4 text-muted">Tên Sản phẩm:</dt>
                    <dd className="col-sm-8">{product.productName}</dd>

                    <dt className="col-sm-4 text-muted">Danh mục:</dt>
                    <dd className="col-sm-8">{product.productKind || 'Giày Nam, Giày Thể Thao'}</dd>

                    <dt className="col-sm-4 text-muted">Thương hiệu:</dt>
                    <dd className="col-sm-8">{product.brand || 'Puma'}</dd>

                    <dt className="col-sm-4 text-muted">Giá bán:</dt>
                    <dd className="col-sm-8">{formatCurrency(product.price)} <TbCurrencyDong/></dd>

                    <dt className="col-sm-4 text-muted">Giá nhập hàng:</dt>
                    <dd className="col-sm-8">{formatCurrency(product.price)} <TbCurrencyDong/></dd>

                    <dt className="col-sm-4 text-muted">Số lượng:</dt>
                    <dd className="col-sm-8">{product.quantitySell}</dd>

                    <dt className="col-sm-12 text-muted mt-2">Mô tả:</dt>
                    <dd className="col-sm-12">{product.detail}</dd>
                </dl>

                <div className="mt-auto pt-3">
                    <Link className="btn btn-warning me-2 rounded-5" to={`/admin${paths.productFix(product.productId)}`}>Sửa</Link>
                    <button className="btn btn-danger rounded-5">Xóa</button>
                </div>
            </div>
        </div>
    );
};

export default ProductInfoDetails;