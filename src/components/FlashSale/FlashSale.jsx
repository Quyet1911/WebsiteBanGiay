import React from 'react';
import { Link } from 'react-router-dom';
import ProductBox from '@components/user/ProductBox/ProductBox';

/**
 * Component hiển thị section Flash Sales, dựa trên thiết kế từ
 * HomePage.jsx và hình ảnh.
 * @param {object} props
 * @param {object[]} props.products - Mảng các sản phẩm để hiển thị
 */
const FlashSale = ({ products = [] }) => {
  
  // Cấu trúc HTML này được lấy từ section#flash trong HomePage.jsx của bạn
  return (
    <section id="flash" className="container my-5">
      
      {/* === Header: Badge, Tiêu đề, và Nút điều hướng (từ ảnh) === */}
      <div className="d-flex align-items-center mb-3">
        <span className="badge bg-danger me-2">Hôm nay</span>
        <h3 className="section-title m-0" style={{ fontSize: '2rem', fontWeight: 700 }}>
          Flash Sales
        </h3>
        
        {/* Phần nút điều hướng (từ ảnh image_67a4db.png)
          Bạn sẽ cần logic cho slider (ví dụ: react-slick, swiper) để làm các nút này hoạt động.
          Hiện tại code của bạn đang dùng Grid, nên tôi tạm ẩn đi.
        */}
        {/* <div className="ms-auto d-flex gap-2">
          <button className="btn btn-outline-secondary rounded-circle" style={{ width: '40px', height: '40px' }}>
            <i className="bi bi-arrow-left"></i>
          </button>
          <button className="btn btn-outline-secondary rounded-circle" style={{ width: '40px', height: '40px' }}>
            <i className="bi bi-arrow-right"></i>
          </button>
        </div>
        */}
      </div>

      {/* === Countdown Timer (Giữ nguyên từ HomePage.jsx) === */}
      <div className="d-flex gap-3 align-items-center mb-3 countdown" id="countdown">
        <div className="time">
          <div className="fw-bold fs-5" data-unit="days">03</div>
          <div className="label small text-muted">Days</div>
        </div>
        <div className="time">
          <div className="fw-bold fs-5" data-unit="hours">23</div>
          <div className="label small text-muted">Hours</div>
        </div>
        <div className="time">
          <div className="fw-bold fs-5" data-unit="minutes">19</div>
          <div className="label small text-muted">Minutes</div>
        </div>
        <div className="time">
          <div className="fw-bold fs-5" data-unit="seconds">56</div>
          <div className="label small text-muted">Seconds</div>
        </div>
      </div>

      {/* === Lưới sản phẩm === */}
      <div className="row g-3">
        {/* * Lặp qua mảng 'products' được truyền vào qua props
          * Sử dụng ProductBox như bạn đã làm trong HomePage.jsx
        */}
        {products.length > 0 ? (
          products.map(product => (
            <div className="col-6 col-md-4 col-lg-3" key={product.id}>
              <ProductBox product={product} />
            </div>
          ))
        ) : (
          <p className="text-muted">Không có sản phẩm flash sale nào.</p>
        )}
      </div>

      {/* === Nút "Tất cả sản phẩm" (Giống trong HomePage.jsx và hình ảnh) === */}
      <div className="text-center mt-4">
        <Link to="/products" className="btn btn-danger" style={{ padding: '10px 40px' }}>
          Tất cả sản phẩm
        </Link>
      </div>
    </section>
  );
};

export default FlashSale;