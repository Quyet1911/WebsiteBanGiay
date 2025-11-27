import React from 'react';
import './ProductCart.css';

import { FaAngleUp, FaAngleDown, TbCurrencyDong } from '@icons/index';

import { BASE_URL } from "@constants/apiEndpoints";

// Hàm format tiền tệ
const formatCurrency = (num) => {
    if (typeof num !== 'number') return '---';
    return num.toLocaleString('vi-VN');
};

const ProductCart = ({
    item,
    onQuantityChange,
    onRemove,
    onToggleSelect,
    isSelected
}) => {

    const { productId, tenSanPham, anhSanPham, soLuong, price } = item;

    // ---handleIncrease và handleDecrease ---
    const handleIncrease = () => {
        const currentQuantity = parseInt(soLuong, 10) || 0;
        onQuantityChange(productId, currentQuantity + 1);
    };

    const handleDecrease = () => {
        const currentQuantity = parseInt(soLuong, 10) || 1;
        if (currentQuantity > 1) {
            onQuantityChange(productId, currentQuantity - 1);
        }
    };

    // --- Xử lý khi input số lượng thay đổi ---
    const handleQuantityInputChange = (e) => {
        const value = e.target.value;

        if (value === "") {
            onQuantityChange(productId, "");
            return;
        }

        let newValue = parseInt(value, 10);

        if (!isNaN(newValue) && newValue >= 1) {
            onQuantityChange(productId, newValue);
        }
        else if (!isNaN(newValue) && newValue < 1) {
            onQuantityChange(productId, 1);
        }
    };

    // --- Xử lý khi rời khỏi input ---
    const handleBlur = (e) => {
        const quantity = parseInt(soLuong, 10) || 0;
        if (quantity < 1) {
            onQuantityChange(productId, 1);
        }
    };

    const handleRemove = () => {
        onRemove(productId);
    };

    const handleSelect = (e) => {
        onToggleSelect(productId, e.target.checked);
    };

    const quantityForCalc = parseInt(soLuong, 10) || 0;
    const itemTotal = price * quantityForCalc;

    const disableDecrease = quantityForCalc <= 1;

    const getImageUrl = (imgUrl) => {
        if (!imgUrl) return '';

        if (imgUrl.startsWith('http')) return imgUrl;

        if (imgUrl instanceof File || imgUrl instanceof Blob) {
            return URL.createObjectURL(imgUrl);
        }

        const cleanBase = BASE_URL.replace(/\/+$/, '');
        const cleanPath = imgUrl.replace(/^\/+/, '');

        return `${cleanBase}/${cleanPath}`;
    };

    return (
        <div className="cart-item row align-items-center rounded-4">
            {/* Cột 1: Sản phẩm */}
            <div className="col-4">
                <div className="product-info d-flex flex-row justify-content-start">
                    <input
                        type="checkbox"
                        className="product-checkbox"
                        checked={isSelected}
                        onChange={(e) => onToggleSelect(e.target.checked)}
                    />
                    <img
                        src={getImageUrl(anhSanPham) || '@assets/logo.jpg'}
                        alt={tenSanPham}
                        className="product-image"
                    />

                    <span className="product-name">{tenSanPham || 'Product Name'}</span>
                </div>
            </div>

            {/* Cột 2: Giá */}
            <div className="col-2 text-center price-text">
                {formatCurrency(price)} <TbCurrencyDong />
            </div>

            {/* Cột 3:  Hiển thị Size */}
            <div className="col-1 text-center">Size: {item.size}</div>

            {/* Cột 4: Số lượng (HYBRID) */}
            <div className="col-2 text-center">
                <div className="quantity-selector rounded-4">

                    {/* THAY THẾ SPAN BẰNG INPUT */}
                    <input
                        type="number"
                        className="quantity-input-hybrid" // Class mới
                        value={soLuong} // Giá trị có thể là ""
                        onChange={handleQuantityInputChange}
                        onBlur={handleBlur}
                        min="1"
                    />

                    <div className="d-flex flex-column">
                        <button className="quantity-btn" onClick={handleIncrease}>
                            <FaAngleUp />
                        </button>

                        <button className="quantity-btn" onClick={handleDecrease} disabled={disableDecrease}>
                            <FaAngleDown />
                        </button>
                    </div>
                </div>
            </div>

            {/* Cột 5: Số tiền (Tổng) */}
            <div className="col-2 text-center price-text item-total">
                {formatCurrency(itemTotal)} <TbCurrencyDong />
            </div>

            {/* Cột 6: Thao tác */}
            <div className="col-1 text-center d-flex">
                <button className="action-btn" onClick={handleRemove}>
                    <span>Xóa</span>
                </button>
                <button
                    className="action-btn ms-2"
                    onClick={() => alert('Chức năng Sửa đang được phát triển.')}
                >
                    <span>Sửa</span>
                </button>
            </div>
        </div>
    );
};

export default ProductCart;