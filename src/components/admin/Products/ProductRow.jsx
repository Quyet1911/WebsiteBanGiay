import React from 'react';
import './ProductRow.css'; 
import { Link } from 'react-router-dom';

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

const ProductRow = ({ id, name, productKind, price, inventory, onDelete }) => {
    return (
        <tr className="product-row-tr">
            <td className="product-row-id"><strong>{toDash(id)}</strong></td>
            <td className="product-row-name">{toDash(name)}</td>
            <td className="product-row-category">{toDash(productKind)}</td>
            <td className="product-row-price">{toDash(formatCurrency(price))} <TbCurrencyDong/></td>
            <td className="product-row-quantity">{toDash(inventory)}</td>
            <td className="product-row-actions">
                <div className="product-row-buttons">
                    <Link
                        className="product-row-btn product-row-btn-edit"
                        to={paths.productFix(id)}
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

                    <Link
                        className="product-row-btn product-row-btn-view"
                        to={paths.productDetail(id)}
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