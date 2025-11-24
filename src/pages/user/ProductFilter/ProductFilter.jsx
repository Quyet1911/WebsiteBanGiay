import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Slider from 'rc-slider';
import 'rc-slider/assets/index.css';
import { FaAngleDown } from '@icons/index';
import ProductBox from '@components/ProductBox/ProductBox';
import { useProductFilter } from '@hooks/user/useProductFilter'; // Đảm bảo bạn đã tạo file này
import './ProductFilter.css';

// Hàm helper định dạng tiền tệ
const formatCurrency = (num) => {
    if (num === null || num === undefined) return '';
    return num.toLocaleString('vi-VN') + ' ₫';
};

// Hàm helper parse chuỗi tiền tệ về số
const parseCurrency = (str) => {
    if (!str) return 0;
    const num = parseInt(String(str).replace(/[^\d]/g, ''));
    return isNaN(num) ? 0 : num;
};

function ProductFilter() {
    // 1. Sử dụng Hook để lấy logic và dữ liệu
    const {
        products,           // Danh sách sản phẩm sau khi lọc
        loading,            // Trạng thái tải
        error,              // Trạng thái lỗi
        filterState,        // State hiện tại của bộ lọc (category, priceRange,...)
        availableOptions,   // Danh sách Categories và Sizes có sẵn từ DB
        handlers,           // Các hàm xử lý: setCategory, setPriceRange, toggleSize...
        constants           // Hằng số (MAX_PRICE)
    } = useProductFilter();

    // 2. State nội bộ (UI State) cho phần Giá
    // Lý do: Cần state riêng để slider mượt mà, chỉ gọi filter thật sự khi nhả chuột (onAfterChange)
    const [localPriceRange, setLocalPriceRange] = useState([0, constants.MAX_PRICE]);
    const [minInput, setMinInput] = useState(formatCurrency(0));
    const [maxInput, setMaxInput] = useState(formatCurrency(constants.MAX_PRICE));
    
    // Đồng bộ state nội bộ khi filterState thay đổi (ví dụ khi reset filter)
    useEffect(() => {
        setLocalPriceRange(filterState.priceRange);
        setMinInput(formatCurrency(filterState.priceRange[0]));
        setMaxInput(formatCurrency(filterState.priceRange[1]));
    }, [filterState.priceRange]);

    // --- Handlers cho UI (Giá) ---
    const handleSliderChange = (newRange) => {
        setLocalPriceRange(newRange);
        setMinInput(formatCurrency(newRange[0]));
        setMaxInput(formatCurrency(newRange[1]));
    };

    const handleSliderAfterChange = (newRange) => {
        // Chỉ gọi filter logic khi người dùng kéo xong để tránh lag
        handlers.setPriceRange(newRange);
    };

    const handleMinInputChange = (e) => setMinInput(e.target.value);
    const handleMaxInputChange = (e) => setMaxInput(e.target.value);

    const handlePriceInputBlur = () => {
        let newMin = parseCurrency(minInput);
        let newMax = parseCurrency(maxInput);

        if (newMin > newMax) newMax = newMin;
        if (newMin < 0) newMin = 0;
        if (newMax > constants.MAX_PRICE) newMax = constants.MAX_PRICE;
        if (newMin > constants.MAX_PRICE) newMin = constants.MAX_PRICE;

        // Cập nhật UI
        setLocalPriceRange([newMin, newMax]);
        setMinInput(formatCurrency(newMin));
        setMaxInput(formatCurrency(newMax));

        // Gọi filter logic
        handlers.setPriceRange([newMin, newMax]);
    };

    // --- Render Grid Sản Phẩm ---
    const renderProductGrid = () => {
        if (loading) return <div className="col-12 text-center p-5">Đang tải sản phẩm...</div>;
        if (error) return <div className="col-12 alert alert-danger">Lỗi kết nối: {error.message}</div>;
        if (products.length === 0) return <div className="col-12 text-center p-5 text-muted">Không tìm thấy sản phẩm nào phù hợp.</div>;
        
        return products.map(product => (
            <div className="col" key={product.productId}>
                <ProductBox product={product} />
            </div>
        ));
    };

    return (
        <div className="container product-filter-page my-4 min-vh-100">
            {/* Breadcrumb */}
            <nav aria-label="breadcrumb">
                <ol className="breadcrumb">
                    <li className="breadcrumb-item"><Link to="/home">Trang chủ</Link></li>
                    <li className="breadcrumb-item active" aria-current="page">Danh mục</li>
                </ol>
            </nav>

            <div className="row g-4">
                {/* --- SIDEBAR --- */}
                <div className="col-lg-3">
                    <aside className="filter-sidebar">
                        
                        {/* 1. Danh mục (Render động từ hook) */}
                        <div className="filter-group">
                            <h5 className="filter-title">Danh mục sản phẩm</h5>
                            {availableOptions.categories.length <= 1 && !loading ? (
                                <p className="text-muted small">Chưa có danh mục.</p>
                            ) : (
                                <ul className="filter-category-list list-unstyled">
                                    {availableOptions.categories.map(category => (
                                        <li key={category}>
                                            <a
                                                href="#"
                                                className={`filter-link ${filterState.category === category ? 'active' : ''}`}
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    handlers.setCategory(category);
                                                }}
                                            >
                                                {category}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>

                        {/* 2. Giá (Slider & Input) */}
                        <div className="filter-group">
                            <div className="filter-title-toggle">
                                <h5 className="filter-title">Giá</h5>
                                <span 
                                    className={`filter-sort-icon ${filterState.sortConfig.key === 'price' ? 'active' : ''} ${filterState.sortConfig.order}`}
                                    onClick={() => handlers.setSort('price')}
                                    title="Sắp xếp theo giá"
                                    style={{ cursor: 'pointer' }}
                                >
                                    <FaAngleDown />
                                </span>
                            </div>
                            
                            <div className="filter-content-wrapper">
                                <div className="price-slider-container">
                                    <Slider
                                        range
                                        min={0}
                                        max={constants.MAX_PRICE}
                                        step={50000}
                                        value={localPriceRange}
                                        onChange={handleSliderChange}
                                        onAfterChange={handleSliderAfterChange}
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

                        {/* 3. Chọn Size (Render động từ hook) */}
                        <div className="filter-group">
                            <div className="filter-title-toggle">
                                <h5 className="filter-title">Chọn size</h5>
                            </div>
                            
                            <div className="filter-content-wrapper mt-3">
                                {availableOptions.sizes.length === 0 ? (
                                    <p className="text-muted small">
                                        {loading ? "Đang tải size..." : "Không có size phù hợp."}
                                    </p>
                                ) : (
                                    <div className="size-checkbox-list">
                                        {availableOptions.sizes.map(size => (
                                            <div className="form-check" key={size}>
                                                <input
                                                    className="form-check-input"
                                                    type="checkbox"
                                                    id={`size-${size}`}
                                                    checked={filterState.selectedSizes.has(size)}
                                                    onChange={() => handlers.toggleSize(size)}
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

                {/* --- MAIN CONTENT --- */}
                <div className="col-lg-9">
                    {/* Toolbar (Optional: Có thể thêm hiển thị số lượng kết quả) */}
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <span className="text-muted small">
                            Tìm thấy {products.length} sản phẩm
                        </span>
                        {/* Dropdown sắp xếp nếu muốn thêm ở đây */}
                    </div>

                    {/* Grid Sản phẩm */}
                    <div className="row row-cols-2 row-cols-md-3 g-3">
                        {renderProductGrid()}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProductFilter;