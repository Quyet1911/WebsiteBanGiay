import React from 'react';
import './ProductBox.css'; // Chúng ta sẽ tạo file CSS này ngay sau đây

const ProductBox = ({ product }) => {
    const {
        name,
        imageUrl,
        price,
        oldPrice,
        discount, // Ví dụ: 40
    } = product;

    return (
        <div className="card product-card">
            <div className="product-image-wrapper">
                <img
                    src={imageUrl}
                    className="card-img-top w-100"
                    alt={name}
                    onError={(e) => e.target.src = "/image-not-found.png"}
                />

                {/* Badge giảm giá (nếu có) */}
                {discount && (
                    <span className="discount-badge">-{discount}%</span>
                )}

                {/* Nút Wishlist */}
                <button className="btn wishlist-btn">
                    <i className="bi bi-heart"></i>
                </button>

                {/* Nút Add To Cart (chỉ xuất hiện khi hover) */}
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