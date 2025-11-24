// src/components/user/ProductCart/ProductCart.jsx
import React from 'react';
import './ProductCart.css'; // File CSS cũng sẽ được cập nhật

import { FaAngleUp, FaAngleDown, TbCurrencyDong } from '@icons/index';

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

    // --- (GIỮ) handleIncrease và handleDecrease ---
    const handleIncrease = () => {
        // Đảm bảo soLuong là số trước khi cộng
        const currentQuantity = parseInt(soLuong, 10) || 0;
        onQuantityChange(productId, currentQuantity + 1);
    };

    const handleDecrease = () => {
        const currentQuantity = parseInt(soLuong, 10) || 1;
        // Không cho phép số lượng nhỏ hơn 1
        if (currentQuantity > 1) {
            onQuantityChange(productId, currentQuantity - 1);
        }
    };

    // --- (THÊM) Xử lý khi input số lượng thay đổi ---
    const handleQuantityInputChange = (e) => {
        const value = e.target.value;

        // Nếu input rỗng, gửi chuỗi rỗng lên component cha
        if (value === "") {
            onQuantityChange(productId, "");
            return;
        }

        let newValue = parseInt(value, 10);

        // Nếu là số hợp lệ và >= 1
        if (!isNaN(newValue) && newValue >= 1) {
            onQuantityChange(productId, newValue); // Gửi số
        }
        // Nếu người dùng cố tình nhập 0 hoặc số âm
        else if (!isNaN(newValue) && newValue < 1) {
            onQuantityChange(productId, 1); // Tự động sửa thành 1
        }
        // Nếu gõ "abc" (NaN), không làm gì cả (giữ giá trị cũ)
    };

    // --- (THÊM) Xử lý khi rời khỏi input ---
    const handleBlur = (e) => {
        // Nếu người dùng rời khỏi input mà nó rỗng hoặc không hợp lệ, đặt lại là 1
        const quantity = parseInt(soLuong, 10) || 0;
        if (quantity < 1) {
            onQuantityChange(productId, 1); // Gọi hàm cha để set giá trị là 1 (number)
        }
    };

    const handleRemove = () => {
        onRemove(productId);
    };

    const handleSelect = (e) => {
        onToggleSelect(productId, e.target.checked);
    };

    // (CẬP NHẬT) Xử lý soLuong có thể là ""
    // Nếu soLuong là rỗng, coi như là 0 để tính toán, nhưng input vẫn hiển thị rỗng
    const quantityForCalc = parseInt(soLuong, 10) || 0;
    const itemTotal = price * quantityForCalc;

    // Đảm bảo soLuong (khi là 1) không bị disable nút giảm
    const disableDecrease = quantityForCalc <= 1;

    return (
        <div className="cart-item row align-items-center rounded-4">
            {/* Cột 1: Sản phẩm (Checkbox, Ảnh, Tên) */}
            <div className="col-4">
                <div className="product-info d-flex flex-row justify-content-around">
                    <input
                        type="checkbox"
                        className="product-checkbox"
                        checked={isSelected}
                        onChange={(e) => onToggleSelect(e.target.checked)}
                    />
                    <img
                        src={anhSanPham || '@assets/logo.jpg'}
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

            {/* Hiển thị Size */}
            <div className="col-1 text-center">Size: {item.size}</div>

            {/* Cột 3: Số lượng (HYBRID) */}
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

            {/* Cột 4: Số tiền (Tổng) */}
            <div className="col-2 text-center price-text item-total">
                {formatCurrency(itemTotal)} <TbCurrencyDong />
            </div>

            {/* Cột 5: Thao tác */}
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