import React from 'react';
import { Link } from 'react-router-dom';
import './WishItem.css';
import { FiTrash2, FiShoppingCart } from 'react-icons/fi';
import { TbCurrencyDong } from "@icons/index";
import { paths } from '@routes/paths'; 
import { BASE_URL } from '@constants/apiEndpoints';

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

const WishItem = ({ product, onRemove }) => {
    const {
        productId,
        productName,
        image,
        price,
        oldPrice,
        Sale,
    } = product;

    const id = productId;
    const name = productName;
    const imageUrl = getImageUrl(image);
    const discount = Sale && Sale !== "0" ? Sale : null;

    // --- Xử lý sự kiện ---

    // Xử lý khi nhấn nút Xóa (thùng rác)
    const handleRemoveClick = (e) => {
        e.preventDefault();
        e.stopPropagation();

        // 2. Gọi hàm được truyền từ cha xuống
        if (onRemove) {
            onRemove();
        }
    };

    // Xử lý khi nhấn "Thêm vào giỏ"
    const handleAddToCart = (e) => {
        e.preventDefault();
        e.stopPropagation();
        // TODO: Kết nối với hook useCart hoặc useAddToCart tại đây
        alert(`Đang thêm ${name} vào giỏ... (Cần tích hợp Cart API)`);
    };

    return (
        <div className="wish-item-card">
            {/* === Phần trên (Ảnh + Actions) === */}
            <div className="wish-item-image-wrapper">
                {/* 5. Cập nhật đường dẫn Link chính xác */}
                <Link to={paths.productUser(id)}>
                    <img
                        src={imageUrl}
                        alt={name}
                        className="wish-item-img"
                        onError={(e) => e.target.src = "/image-not-found.png"} // Fallback ảnh lỗi
                    />
                </Link>

                {/* Badge giảm giá */}
                {discount && (
                    <span className="wish-item-discount-badge">-{discount}%</span>
                )}

                {/* Nút Xóa (thùng rác) */}
                <button
                    className="wish-item-delete-btn"
                    onClick={handleRemoveClick}
                    aria-label="Xóa khỏi yêu thích"
                    title="Xóa"
                >
                    <FiTrash2 />
                </button>

                {/* Nút "Thêm vào giỏ" */}
                <button
                    className="wish-item-add-cart-btn"
                    onClick={handleAddToCart}
                >
                    <FiShoppingCart size={16} />
                    <span>Thêm vào giỏ</span>
                </button>
            </div>

            {/* === Phần dưới (Thông tin) === */}
            <div className="wish-item-info">
                <h3 className="wish-item-name">
                    <Link to={paths.productUser(id)}>{name}</Link>
                </h3>
                <div className="wish-item-prices">
                    <span className="wish-item-price">{formatCurrency(price)}<TbCurrencyDong /></span>
                    {oldPrice && (
                        <span className="wish-item-old-price">{formatCurrency(oldPrice)}<TbCurrencyDong /></span>
                    )}
                </div>
            </div>
        </div>
    );
};

export default WishItem;