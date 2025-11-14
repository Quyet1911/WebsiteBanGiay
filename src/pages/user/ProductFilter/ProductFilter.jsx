import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Slider from 'rc-slider';
import 'rc-slider/assets/index.css';
import { FaAngleDown } from '@icons/index';
import { useProductInfo } from '@hooks/admin/products/useProductInfo';
import ProductBox from '@components/ProductBox/ProductBox';
import './ProductFilter.css';

const CATEGORIES = ['Tất cả', 'Giày Nam', 'Giày Nữ', 'Dép / Sandal'];
// 1. XÓA MẢNG SIZES CỨNG
// const SIZES = ['40', '40.5', '41', '42', '42.5', '43']; 

const MAX_PRICE = 10000000;

const formatCurrency = (num) => {
    if (num === null || num === undefined) return '';
    return num.toLocaleString('vi-VN') + ' ₫';
};

const parseCurrency = (str) => {
    if (!str) return 0;
    const num = parseInt(String(str).replace(/[^\d]/g, ''));
    return isNaN(num) ? 0 : num;
};

const getMinSize = (product) => {
    if (!product || !Array.isArray(product.sizes) || product.sizes.length === 0) {
        return Infinity;
    }
    const sizeNumbers = product.sizes.map(s => parseFloat(s.sizes)).filter(s => !isNaN(s));
    return Math.min(...sizeNumbers);
};

function ProductFilter() {
    // --- State ---
    const [activeCategory, setActiveCategory] = useState('Tất cả');
    const [selectedSizes, setSelectedSizes] = useState(new Set());
    const [priceRange, setPriceRange] = useState([0, MAX_PRICE]);
    const [minInput, setMinInput] = useState(formatCurrency(0));
    const [maxInput, setMaxInput] = useState(formatCurrency(MAX_PRICE));
    const [sortConfig, setSortConfig] = useState({ key: null, order: 'desc' });

    // --- Lấy dữ liệu ---
    const {
        productInfo: allProducts,
        loading,
        error
    } = useProductInfo();

    // --- 2. TÍNH TOÁN DANH SÁCH SIZE TỪ DỮ LIỆU SẢN PHẨM ---
    const availableSizes = useMemo(() => {
        if (!allProducts || !Array.isArray(allProducts)) return [];

        const sizeSet = new Set();

        allProducts.forEach(product => {
            // Kiểm tra nếu sản phẩm có mảng sizes
            if (Array.isArray(product.sizes)) {
                product.sizes.forEach(sizeObj => {
                    // sizeObj có dạng { sizes: "40", ... } dựa trên swagger/code cũ
                    if (sizeObj.sizes) {
                        sizeSet.add(sizeObj.sizes);
                    }
                });
            }
        });

        // Chuyển Set thành mảng và sắp xếp tăng dần
        return Array.from(sizeSet).sort((a, b) => {
            // Cố gắng chuyển sang số để so sánh chính xác (ví dụ 39 < 40)
            const numA = parseFloat(a);
            const numB = parseFloat(b);
            if (!isNaN(numA) && !isNaN(numB)) {
                return numA - numB;
            }
            // Nếu không phải số thì so sánh chuỗi
            return a.localeCompare(b);
        });
    }, [allProducts]);
    // -------------------------------------------------------

    // --- Logic lọc & Sắp xếp (Giữ nguyên) ---
    const filteredProducts = useMemo(() => {
        if (loading || !Array.isArray(allProducts)) {
            return [];
        }

        let products = allProducts;

        if (activeCategory !== 'Tất cả') {
            products = products.filter(p => p.productKind === activeCategory);
        }

        products = products.filter(p =>
            p.price >= priceRange[0] &&
            p.price <= priceRange[1]
        );

        if (selectedSizes.size > 0) {
            products = products.filter(p =>
                Array.isArray(p.sizes) &&
                p.sizes.some(s => selectedSizes.has(s.sizes))
            );
        }

        if (sortConfig.key) {
            const multiplier = sortConfig.order === 'asc' ? 1 : -1;
            products.sort((a, b) => {
                if (sortConfig.key === 'price') {
                    return (a.price - b.price) * multiplier;
                }
                if (sortConfig.key === 'size') {
                    return (getMinSize(a) - getMinSize(b)) * multiplier;
                }
                return 0;
            });
        }

        return products;
    }, [allProducts, loading, activeCategory, priceRange, selectedSizes, sortConfig]);

    // --- Handlers (Giữ nguyên) ---
    const handleSort = (key) => {
        setSortConfig(currentConfig => {
            if (currentConfig.key !== key) {
                return { key: key, order: 'desc' };
            }
            return {
                key: key,
                order: currentConfig.order === 'desc' ? 'asc' : 'desc'
            };
        });
    };

    const handleSliderChange = (newRange) => {
        setPriceRange(newRange);
        setMinInput(formatCurrency(newRange[0]));
        setMaxInput(formatCurrency(newRange[1]));
    };
    const handleMinInputChange = (e) => setMinInput(e.target.value);
    const handleMaxInputChange = (e) => setMaxInput(e.target.value);
    
    const handlePriceInputBlur = () => {
        let newMin = parseCurrency(minInput);
        let newMax = parseCurrency(maxInput);
        if (newMin > newMax) newMax = newMin;
        if (newMin < 0) newMin = 0;
        if (newMax > MAX_PRICE) newMax = MAX_PRICE;
        if (newMin > MAX_PRICE) newMin = MAX_PRICE;
        setPriceRange([newMin, newMax]);
        setMinInput(formatCurrency(newMin));
        setMaxInput(formatCurrency(newMax));
    };

    const handleCategoryClick = (e, category) => {
        e.preventDefault();
        setActiveCategory(category);
    };

    const handleSizeChange = (size) => {
        setSelectedSizes(prevSet => {
            const newSet = new Set(prevSet);
            if (newSet.has(size)) newSet.delete(size);
            else newSet.add(size);
            return newSet;
        });
    };

    const renderProductGrid = () => {
        if (loading) return <div className="col-12 text-center p-5">Đang tải sản phẩm...</div>;
        if (error) return <div className="col-12 alert alert-danger">Lỗi: {error.message}</div>;
        if (filteredProducts.length === 0) return <div className="col-12 text-center p-5 text-muted">Không tìm thấy sản phẩm nào.</div>;
        
        return filteredProducts.map(product => (
            <div className="col" key={product.productId}>
                <ProductBox product={product} />
            </div>
        ));
    };

    return (
        <div className="container product-filter-page my-4 min-vh-100">
            <nav aria-label="breadcrumb">
                <ol className="breadcrumb">
                    <li className="breadcrumb-item"><Link to="/home">Trang chủ</Link></li>
                    <li className="breadcrumb-item active" aria-current="page">Danh mục</li>
                </ol>
            </nav>

            <div className="row g-4">
                <div className="col-lg-3">
                    <aside className="filter-sidebar">
                        
                        {/* Danh mục */}
                        <div className="filter-group">
                            <h5 className="filter-title">Danh mục sản phẩm</h5>
                            <ul className="filter-category-list list-unstyled">
                                {CATEGORIES.map(category => (
                                    <li key={category}>
                                        <a
                                            href="#"
                                            className={`filter-link ${activeCategory === category ? 'active' : ''}`}
                                            onClick={(e) => handleCategoryClick(e, category)}
                                        >
                                            {category}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Giá */}
                        <div className="filter-group">
                            <div className="filter-title-toggle">
                                <h5 className="filter-title">Giá</h5>
                                <span 
                                    className={`filter-sort-icon ${sortConfig.key === 'price' ? 'active' : ''} ${sortConfig.order}`}
                                    onClick={() => handleSort('price')}
                                    title={`Sắp xếp theo giá ${sortConfig.key === 'price' && sortConfig.order === 'desc' ? 'tăng dần' : 'giảm dần'}`}
                                >
                                    <FaAngleDown />
                                </span>
                            </div>
                            
                            <div className="filter-content-wrapper">
                                <div className="price-slider-container">
                                    <Slider
                                        range
                                        min={0}
                                        max={MAX_PRICE}
                                        step={50000}
                                        value={priceRange}
                                        onChange={handleSliderChange}
                                        className="price-slider"
                                    />
                                </div>
                                <div className="price-inputs d-flex align-items-center gap-2 mt-3">
                                    <input
                                        type="text"
                                        className="form-control price-input"
                                        value={minInput}
                                        onChange={handleMinInputChange}
                                        onBlur={handlePriceInputBlur}
                                    />
                                    <span>-</span>
                                    <input
                                        type="text"
                                        className="form-control price-input"
                                        value={maxInput}
                                        onChange={handleMaxInputChange}
                                        onBlur={handlePriceInputBlur}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Size (CẬP NHẬT RENDER) */}
                        <div className="filter-group">
                            <div className="filter-title-toggle">
                                <h5 className="filter-title">Chọn size</h5>
                            </div>
                            
                            <div className="filter-content-wrapper mt-3">
                                {/* Hiển thị thông báo nếu không có size nào */}
                                {availableSizes.length === 0 ? (
                                    <p className="text-muted small">Đang tải hoặc không có size...</p>
                                ) : (
                                    <div className="size-checkbox-list">
                                        {/* 3. DÙNG availableSizes THAY VÌ SIZES */}
                                        {availableSizes.map(size => (
                                            <div className="form-check" key={size}>
                                                <input
                                                    className="form-check-input"
                                                    type="checkbox"
                                                    id={`size-${size}`}
                                                    checked={selectedSizes.has(size)}
                                                    onChange={() => handleSizeChange(size)}
                                                />
                                                <label className="form-check-label" htmlFor={`size-${size}`}>
                                                    {size}
                                                </label>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                    </aside>
                </div>

                <div className="col-lg-9">
                    <div className="row row-cols-2 row-cols-md-3 g-3">
                        {renderProductGrid()}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProductFilter;