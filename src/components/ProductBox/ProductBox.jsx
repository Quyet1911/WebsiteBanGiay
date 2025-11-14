import React from 'react';
import { Link } from 'react-router-dom'; // 1. Import Link
import { paths } from '@routes/paths'; // 2. Import paths
import './ProductBox.css';

// 3. Cập nhật: Thêm 'product' vào prop
const ProductBox = ({ product }) => {
    
    // 4. Lấy thêm thông tin từ 'product'
    const {
        name,
        imageUrl,
        price,
        oldPrice,
        discount,
        id,          // Lấy id (từ dummy data)
        productId, // Lấy productId (từ API)
    } = product;

    // 5. Lấy ID chính xác
    const effectiveId = productId || id;

    return (
        <div className="card product-card">
            <div className="product-image-wrapper">
                <img
                    src={imageUrl}
                    className="card-img-top w-100"
                    alt={name}
                    onError={(e) => e.target.src = "/image-not-found.png"}
                />

                {discount && (
                    <span className="discount-badge">-{discount}%</span>
                )}

                {/* 6. THÊM NÚT MẮT (DÙNG <Link>) */}
                {/* Nút này sẽ điều hướng đến trang ProductUser */}
                <Link 
                    to={paths.productUser(effectiveId)} 
                    className="btn product-icon-btn quick-view-btn" // Dùng class mới
                >
                    <i className="bi bi-eye"></i>
                </Link>

                {/* 7. CẬP NHẬT NÚT WISHLIST */}
                {/* Dùng class mới và giữ nguyên logic (nếu có) */}
                <button className="btn product-icon-btn wishlist-btn">
                    <i className="bi bi-heart"></i>
                </button>

                {/* Nút Add To Cart (giữ nguyên) */}
                <button className="btn add-to-cart-btn">
                    Add To Cart
                </button>
            </div>

            <div className="card-body product-info">
                <h5 className="product-name">{name}</h5>
                <div className="price-wrapper">
                    <span className="price">${price}</span>
                    {oldPrice && (
                        <span className="old-price">${oldPrice}</span>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductBox;