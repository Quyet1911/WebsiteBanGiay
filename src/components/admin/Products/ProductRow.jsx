import React from 'react';
import './ProductRow.css'; //
import { Link } from 'react-router-dom';

// 1. Import file paths
import { paths } from '@routes/paths';

import { TbCurrencyDong } from '@icons/index';
const formatCurrency = (num) => {
    try {
        if (typeof num === 'number') {
            return `${num.toLocaleString('vi-VN', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
        }
        return num || '---';
    } catch {
        return `${Number(num || 0).toLocaleString('vi-VN', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
    }   
};

const isBlank = (v) => v === undefined || v === null || v === "" || v === "---";
const toDash = (v) => (isBlank(v) ? "---" : v);
// --------------------------------------------------------

/**
 * Component render 1 HÀNG (<tr>) của bảng sản phẩm.
 * * 2. Xóa props 'toFix' và 'toDetail' khỏi danh sách
 * Component này giờ chỉ cần 'id' để tự tạo link.
 */
const ProductRow = ({ id, name, category, price, quantity, onDelete }) => {
    return (
        <tr className="product-row-tr">
            <td className="product-row-id"><strong>{toDash(id)}</strong></td>
            <td className="product-row-name">{toDash(name)}</td>
            <td className="product-row-category">{toDash(category)}</td>
            <td className="product-row-price">{toDash(formatCurrency(price))} <TbCurrencyDong/></td>
            <td className="product-row-quantity">{toDash(quantity)}</td>
            <td className="product-row-actions">
                <div className="product-row-buttons">
                    {/* 3. Dùng 'paths.productFix(id)' */}
                    <Link
                        className="product-row-btn product-row-btn-edit"
                        to={`/admin${paths.productFix(id)}`}
                        style={{textDecoration: "none"}}
                    >
                        Sửa
                    </Link>

                    <Link
                        className="product-row-btn product-row-btn-delete"
                        onClick={() => onDelete(id)}
                        style={{textDecoration: "none"}}
                    >
                        Xóa
                    </Link>

                    {/* 4. Dùng 'paths.productDetail(id)' */}
                    <Link
                        className="product-row-btn product-row-btn-view"
                        to={`/admin${paths.productDetail(id)}`}
                        style={{textDecoration: "none"}}
                    >
                        Xem sản phẩm
                    </Link>
                </div>
            </td>
        </tr>
    );
};

export default ProductRow;