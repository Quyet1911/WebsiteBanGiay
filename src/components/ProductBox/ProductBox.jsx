import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { paths } from '@routes/paths';
import './ProductBox.css';
import { TbCurrencyDong } from '@icons/index';
import { FaHeart, FaRegHeart, FaEye } from "@icons/index";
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
                    className="product-icon-btn quick-view-btn"
                >
                    <FaEye />
                </Link>

                {/* 7. NÚT WISHLIST */}
                <button
                    className="btn-wishlist"
                    onClick={handleLikeClick}
                    title={isLiked ? "Bỏ thích" : "Yêu thích"}
                >
                    {isLiked ? (
                        <FaHeart size={18} color="#ff4d4f" />
                    ) : (
                        <FaRegHeart size={18} color="#595959" />
                    )}
                </button>

                {/* Nút Add To Cart */}
                <button className="add-to-cart-btn" onClick={handleDetailClick}>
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