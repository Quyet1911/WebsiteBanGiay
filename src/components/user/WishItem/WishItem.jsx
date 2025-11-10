import React from 'react';
import { Link } from 'react-router-dom';
import './WishItem.css'; // CSS riêng cho component này
import { FiTrash2, FiShoppingCart } from 'react-icons/fi'; // Icon từ react-icons

/**
 * Component này được chuyên biệt hóa cho trang WishList.
 * Nó khác với ProductBox.jsx và có sẵn nút Xóa/Thêm vào giỏ.
 */
const WishItem = ({ product }) => {
    // Lấy thông tin sản phẩm từ prop
    const {
        id,
        name,
        imageUrl,
        price,
        oldPrice,
        discount, // ví dụ: 30 (chỉ là con số)
    } = product;

    // --- Xử lý sự kiện (Tạm thời) ---
    // Bạn sẽ thay thế các 'alert' bằng logic gọi API hoặc Context
    
    // Xử lý khi nhấn nút Xóa (thùng rác)
    const handleRemove = (e) => {
        e.preventDefault(); // Ngăn component Link (cha) điều hướng
        e.stopPropagation(); // Ngăn sự kiện nổi bọt
        alert(`Xóa ${name} khỏi WishList`);
        // TODO: Gọi API/context để xóa sản phẩm khỏi danh sách yêu thích
    };

    // Xử lý khi nhấn "Thêm vào giỏ"
    const handleAddToCart = (e) => {
        e.preventDefault();
        e.stopPropagation();
        alert(`Thêm ${name} vào giỏ hàng`);
        // TODO: Gọi API/context để thêm sản phẩm vào giỏ hàng
    };
    // ---------------------------------

    return (
        <div className="wish-item-box">
            {/* === Phần trên (Hình ảnh và các nút) === */}
            <div className="wish-item-image-wrapper">
                {/* Ảnh sản phẩm (bọc trong Link) */}
                <Link to={`/product/${id}`} className="wish-item-image-link">
                    <img src={imageUrl} alt={name} className="wish-item-image" />
                </Link>

                {/* Badge giảm giá (nếu có) */}
                {discount && (
                    <span className="wish-item-discount-badge">-{discount}%</span>
                )}

                {/* Nút Xóa (thùng rác) */}
                <button 
                    className="wish-item-delete-btn" 
                    onClick={handleRemove}
                    aria-label="Xóa khỏi yêu thích"
                >
                    <FiTrash2 />
                </button>

                {/* Nút "Thêm vào giỏ" (chỉ hiện khi hover) */}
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
                    <Link to={`/product/${id}`}>{name}</Link>
                </h3>
                <div className="wish-item-prices">
                    <span className="wish-item-price">${price}</span>
                    {oldPrice && (
                        <span className="wish-item-old-price">${oldPrice}</span>
                    )}
                </div>
            </div>
        </div>
    );
};

export default WishItem;