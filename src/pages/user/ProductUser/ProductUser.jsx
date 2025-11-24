import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useProductUser } from '@hooks/user/useProductUser'; // 1. Tên hook là useProductUser
import { useAddToCart } from '@hooks/user/useAddToCart';
import { FaTruck, FaRepeat, TbCurrencyDong } from '@icons/index';
import './ProductUser.css';

// Hàm helper format tiền tệ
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

// 2. Sửa tên component cho thống nhất
function ProductUser() {
    const { id } = useParams();
    const navigate = useNavigate();

    // 3. Sửa tên hook ở đây
    const { productDetail, loading, error } = useProductUser(id);

    const { addToCart, loading: addingToCart } = useAddToCart();


    // State cho UI
    const [selectedSize, setSelectedSize] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [mainImage, setMainImage] = useState(null);

    // Gộp ảnh chính và ảnh phụ từ API
    const allImages = useMemo(() => {
        if (!productDetail || !productDetail.productId) return [];

        const mainImg = productDetail.image;
        const galleryImgs = productDetail.productImages?.map(img => img.imageUrl) || [];

        // Gộp lại và loại bỏ trùng lặp
        const combined = [mainImg, ...galleryImgs.filter(img => img !== mainImg && img)];
        return combined.filter(Boolean);
    }, [productDetail]);

    // Effect để cập nhật state khi data từ hook về
    useEffect(() => {
        if (productDetail && productDetail.productId) {
            // Đặt ảnh chính
            setMainImage(allImages[0] || null);

            // Đặt size mặc định (nếu có)
            if (productDetail.sizes && productDetail.sizes.length > 0) {
                setSelectedSize(productDetail.sizes[0].sizes);
            }
        }
    }, [productDetail, allImages]);

    // --- Handlers ---
    const handleQuantityChange = (amount) => {
        setQuantity(prev => {
            const newQuantity = prev + amount;
            return newQuantity < 1 ? 1 : newQuantity; // Ngăn số lượng < 1
        });
    };

    const handleSizeSelect = (size) => {
        setSelectedSize(size);
    };

    const handleThumbnailClick = (imgUrl) => {
        setMainImage(imgUrl);
    };

    const handleAddToCart = async () => {
        if (!productDetail || !productDetail.productId) return;

        if (!selectedSize) {
            alert('Vui lòng chọn size trước khi thêm vào giỏ hàng!');
            return;
        }

        if (quantity < 1) {
            alert('Số lượng phải lớn hơn 0!');
            return;
        }

        const success = await addToCart(productDetail, selectedSize, quantity);

    };



    // --- Render Logic ---
    if (loading) {
        return <div className="container product-detail-page my-4 text-center">Đang tải...</div>;
    }

    if (error) {
        return <div className="container product-detail-page my-4 alert alert-danger">Lỗi: {error.message}</div>;
    }

    if (!productDetail || !productDetail.productId) {
        return <div className="container product-detail-page my-4 text-center">Không tìm thấy sản phẩm.</div>;
    }

    return (
        <div className="container product-detail-page my-4 min-vh-100">
            {/* Breadcrumbs */}
            <nav aria-label="breadcrumb">
                <ol className="breadcrumb">
                    <li className="breadcrumb-item"><Link to="/home">Trang chủ</Link></li>
                    <li className="breadcrumb-item active" aria-current="page">{productDetail.productName}</li>
                </ol>
            </nav>

            <div className="row g-4">
                {/* === CỘT TRÁI: HÌNH ẢNH === */}
                <div className="col-lg-7 d-flex gap-3">
                    {/* Gallery (dọc) */}
                    <div className="product-thumbnails">
                        {allImages.map((img, index) => (
                            <div
                                key={index}
                                className={`thumbnail-img ${mainImage === img ? 'active' : ''}`}
                                onClick={() => handleThumbnailClick(img)}
                            >
                                <img
                                    src={img}
                                    alt={`Thumbnail ${index + 1}`}
                                />
                            </div>
                        ))}
                    </div>
                    {/* Ảnh chính */}
                    <div className="product-main-image">
                        <img src={mainImage} alt={productDetail.productName} />
                    </div>
                </div>

                {/* === CỘT PHẢI: THÔNG TIN & HÀNH ĐỘNG === */}
                <div className="col-lg-5">
                    <div className="product-info-box">
                        <h1 className="product-title">{productDetail.productName}</h1>
                        <span className="product-price">{formatCurrency(productDetail.price)} <TbCurrencyDong/> </span>

                        <p className="product-description">
                            {productDetail.detail || 'Chưa có mô tả cho sản phẩm này.'}
                        </p>

                        <hr className="my-3" />

                        {/* Size */}
                        <div className="product-options">
                            <label className="option-label">Size:</label>
                            <div className="size-selector">
                                {productDetail.sizes?.length > 0 ? (
                                    productDetail.sizes.map(s => (
                                        <button
                                            key={s.stt || s.sizes}
                                            className={`size-btn ${selectedSize === s.sizes ? 'active' : ''}`}
                                            onClick={() => handleSizeSelect(s.sizes)}
                                        >
                                            {s.sizes}
                                        </button>
                                    ))
                                ) : (
                                    <span className="text-muted">Không có size</span>
                                )}
                            </div>
                        </div>

                        {/* Quantity */}
                        <div className="product-options">
                            <label className="option-label">Số lượng:</label>
                            <div className="quantity-selector-detail">
                                <button className="q-btn" onClick={() => handleQuantityChange(-1)} disabled={quantity <= 1}>
                                    <i className="bi bi-dash-lg"></i>
                                </button>
                                <input type="text" value={quantity} readOnly className="q-input" />
                                <button className="q-btn" onClick={() => handleQuantityChange(1)}>
                                    <i className="bi bi-plus-lg"></i>
                                </button>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="action-buttons">
                            <button
                                className="btn btn-outline-dark btn-add-cart"
                                onClick={handleAddToCart}
                                disabled={addingToCart}
                            >
                                {addingToCart ? 'Đang thêm...' : 'Thêm vào giỏ'}
                            </button>

                            <button className="btn btn-outline-dark btn-wishlist">
                                <i className="bi bi-heart"></i>
                            </button>
                        </div>


                        {/* Info Boxes (Giống trong hình) */}
                        <div className="info-box-wrapper">
                            <div className="info-box">
                                <FaTruck className="info-icon" />
                                <div>
                                    <span className="info-title">Miễn phí vận chuyển</span>
                                    <p className="info-text">Enter your postal code for Delivery Availability</p>
                                </div>
                            </div>
                            <div className="info-box last">
                                <FaRepeat className="info-icon" />
                                <div>
                                    <span className="info-title">Chính sách đổi trả</span>
                                    <p className="info-text">Đổi trả trong vòng 30 ngày</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// 4. Sửa tên export
export default ProductUser;