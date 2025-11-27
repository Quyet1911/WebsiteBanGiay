import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // 1. Import Link
import { paths } from '@routes/paths'; // 2. Import paths
import './ProductBox.css';
import { TbCurrencyDong } from '@icons/index';
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useWishList } from "@hooks/user/useWishList";
import { BASE_URL } from "@constants/apiEndpoints";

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

// 3. Cập nhật: Thêm 'product' vào prop
const ProductBox = ({ product }) => {

    const { isInWishList, handleToggleWishList } = useWishList();

    const isLiked = isInWishList(product.productId);

    const navigate = useNavigate();
    // 4. Lấy thông tin từ 'product'
    const {
        productName,
        image,
        price,
        oldPrice,
        sale,
        productId,
    } = product;

    const name = productName;
    const imageUrl = getImageUrl(image);
    const discount = sale && sale !== "0" ? sale : null;

    // 5. Lấy ID chính xác
    const effectiveId = productId;

    // 4. Hàm xử lý thêm vào giỏ
    const handleDetailClick = (e) => {
        e.preventDefault();
        navigate(paths.productUser(effectiveId));
    };

    const handleLikeClick = (e) => {
        e.preventDefault();
        handleToggleWishList(product.productId);
    };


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

                {/* 6. NÚT MẮT  */}
                <Link
                    to={paths.productUser(effectiveId)}
                    className="btn product-icon-btn quick-view-btn"
                >
                    <i className="bi bi-eye"></i>
                </Link>

                {/* 7. CẬP NHẬT NÚT WISHLIST */}
                <button
                    className="btn-wishlist"
                    onClick={handleLikeClick}
                    title={isLiked ? "Bỏ thích" : "Yêu thích"}
                    style={{
                        position: 'absolute',
                        top: '10px',
                        right: '10px',
                        background: 'rgba(255, 255, 255, 0.8)',
                        border: 'none',
                        borderRadius: '50%',
                        width: '35px',
                        height: '35px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        zIndex: 10,
                        boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                        transition: 'transform 0.2s'
                    }}
                >
                    {isLiked ? (
                        <FaHeart size={18} color="#ff4d4f" /> // Tim đỏ
                    ) : (
                        <FaRegHeart size={18} color="#595959" /> // Tim rỗng
                    )}
                </button>

                {/* Nút Add To Cart (giữ nguyên) */}
                <button className="btn add-to-cart-btn" onClick={handleDetailClick}>
                    Chi tiết
                </button>
            </div>

            <div className="card-body product-info">
                <h5 className="product-name">{name}</h5>
                <div className="price-wrapper">
                    <span className="price">{formatCurrency(price)} <TbCurrencyDong /> </span>
                    {oldPrice && (
                        <span className="old-price">{oldPrice}</span>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductBox;