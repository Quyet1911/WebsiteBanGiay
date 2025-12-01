import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link, useNavigate, useLocation } from 'react-router-dom';
import { useProductUser } from '@hooks/user/useProductUser';
import { useAddToCart } from '@hooks/user/useAddToCart';
import { FaTruck, FaRepeat, TbCurrencyDong } from '@icons/index';
import './ProductUser.css';
import { BASE_URL } from "@constants/apiEndpoints";
import { paths } from '@routes/paths';
import {toast } from 'react-toastify';

// Format tiền
const formatCurrency = (num) => {
    try {
        if (typeof num === 'number') {
            return num.toLocaleString('vi-VN');
        }
        return num || '---';
    } catch {
        return Number(num || 0).toLocaleString('vi-VN');
    }
};

// Convert image URL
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


function ProductUser() {
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();

    const { productDetail, loading, error } = useProductUser(id);
    const { addToCart, loading: addingToCart } = useAddToCart();

    const [selectedSize, setSelectedSize] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [mainImage, setMainImage] = useState(null);

    // Gộp ảnh
    const allImages = useMemo(() => {
        if (!productDetail) return [];

        const mainImg = productDetail.image;
        const galleryImgs = productDetail.productImages?.map(img => img.imageUrl) || [];

        // Gộp
        const merged = [mainImg, ...galleryImgs];

        // Loại trùng ảnh
        const unique = merged.filter((url, index) =>
            url && merged.indexOf(url) === index
        );

        // Convert URL
        return unique.map(url => getImageUrl(url));
    }, [productDetail]);


    // Khi productDetail về → set ảnh chính + size mặc định
    useEffect(() => {
        if (!productDetail) return;

        setMainImage(allImages[0] || "/image-not-found.png");

        if (productDetail.sizes?.length > 0) {
            setSelectedSize(productDetail.sizes[0].sizes);
        }
    }, [productDetail, allImages]);

    const currentSizeInfo = useMemo(() => {
        if (!productDetail?.sizes || !selectedSize) return null;
        return productDetail.sizes.find(s => s.sizes === selectedSize);
    }, [productDetail, selectedSize]);

    const handleAddToCart = async () => {
        // 1. Bắt buộc chọn size
        if (!selectedSize) {
            toast.error('Vui lòng chọn size!');
            return;
        }

        const token = localStorage.getItem('token');
        if (!token) {
            navigate(paths.LOGIN, {
                state: {
                    from: location.pathname + location.search,
                },
            });
            return;
        }

        // 3. Đã đăng nhập thì thêm vào giỏ
        await addToCart(productDetail, selectedSize, quantity);
    };

    if (loading) return <div className="text-center my-4">Đang tải...</div>;
    if (error) return <div className="alert alert-danger my-4">Lỗi: {error.message}</div>;
    if (!productDetail) return <div className="text-center my-4">Không tìm thấy sản phẩm.</div>;

    return (
        <div className="container product-detail-page my-4 min-vh-100">

            {/* Breadcrumb */}
            <nav aria-label="breadcrumb">
                <ol className="breadcrumb">
                    <li className="breadcrumb-item"><Link to="/home">Trang chủ</Link></li>
                    <li className="breadcrumb-item active" aria-current="page">{productDetail.productName}</li>
                </ol>
            </nav>

            <div className="row g-4">

                {/* Ảnh sản phẩm */}
                <div className="col-lg-7 d-flex gap-3">
                    <div className="product-thumbnails">
                        {allImages.map((img, index) => (
                            <div
                                key={index}
                                className={`thumbnail-img ${mainImage === img ? 'active' : ''}`}
                                onClick={() => setMainImage(img)}
                            >
                                <img src={img} alt={`Thumbnail-${index}`} />
                            </div>
                        ))}
                    </div>

                    <div className="product-main-image">
                        <img src={mainImage} alt={productDetail.productName} />
                    </div>
                </div>

                {/* Thông tin sản phẩm */}
                <div className="col-lg-5">
                    <div className="product-info-box">
                        <h1 className="product-title">{productDetail.productName}</h1>
                        <span className="product-price">
                            {formatCurrency(productDetail.price)} <TbCurrencyDong />
                        </span>

                        <p className="product-description">
                            {productDetail.detail || 'Chưa có mô tả.'}
                        </p>

                        <hr />

                        {/* Size */}
                        <div className="product-options">
                            <label className="option-label">Size:</label>
                            <div className="size-selector">
                                {productDetail.sizes?.map(s => (
                                    <button
                                        key={s.sizes}
                                        className={`size-btn ${selectedSize === s.sizes ? 'active' : ''}`}
                                        onClick={() => setSelectedSize(s.sizes)}
                                    >
                                        {s.sizes}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Tồn kho */}
                        <div className="product-options">
                            <label className="option-label">Còn lại:</label>
                            <div className="d-flex align-items-center" style={{ height: '40px' }}>
                                {currentSizeInfo ? (
                                    <span className="fw-bold fs-6">
                                        {currentSizeInfo.inventory}
                                    </span>
                                ) : (
                                    <span className="text-muted">--</span>
                                )}
                            </div>
                        </div>

                        {/* Quantity */}
                        <div className="product-options">
                            <label className="option-label">Số lượng:</label>
                            <div className="quantity-selector-detail">
                                <button className="q-btn" onClick={() => setQuantity(q => Math.max(1, q - 1))}>
                                    <i className="bi bi-dash-lg"></i>
                                </button>
                                <input type="text" value={quantity} readOnly className="q-input" />
                                <button className="q-btn" onClick={() => setQuantity(q => q + 1)}>
                                    <i className="bi bi-plus-lg"></i>
                                </button>
                            </div>
                        </div>

                        {/* Action */}
                        <div className="action-buttons">
                            <button
                                className="btn btn-outline-dark btn-add-cart"
                                onClick={handleAddToCart}
                                disabled={addingToCart}
                            >
                                {addingToCart ? 'Đang thêm...' : 'Thêm vào giỏ'}
                            </button>
                        </div>

                        {/* Info */}
                        <div className="info-box-wrapper">
                            <div className="info-box">
                                <FaTruck className="info-icon" />
                                <div>
                                    <span className="info-title">Miễn phí vận chuyển</span>
                                    <p className="info-text">Áp dụng toàn quốc</p>
                                </div>
                            </div>

                            <div className="info-box last">
                                <FaRepeat className="info-icon" />
                                <div>
                                    <span className="info-title">Đổi trả 30 ngày</span>
                                    <p className="info-text">Không cần lý do</p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

                <button
                    className='btn btn-outline-dark col-1'
                    onClick={() => navigate(-1)}
                >
                    Quay lại
                </button>

            </div>

        </div>
    );
}

export default ProductUser;
