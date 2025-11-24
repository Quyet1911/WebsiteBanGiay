import React from 'react';
import ProductBox from '@components/ProductBox/ProductBox';
import { useAllProducts } from '@hooks/user/useAllProducts'; // Import hook vừa tạo
import './AllProducts.css';

const AllProducts = () => {
    // 1. Sử dụng hook để lấy dữ liệu
    const { products, loading, error } = useAllProducts();

    // 2. Xử lý trạng thái Loading
    if (loading) {
        return (
            <div className="container py-5 text-center">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    // 3. Xử lý trạng thái Error
    if (error) {
        return (
            <div className="container py-5 text-center text-danger">
                <p>Đã có lỗi xảy ra khi tải sản phẩm.</p>
            </div>
        );
    }

    // 4. Render giao diện
    return (
        <section className="all-products-section py-5">
            <div className="container">
                <div className="section-header text-center mb-5">
                    <h2 className="section-title fw-bold">Tất Cả Sản Phẩm</h2>
                    <p className="text-muted">Bộ sưu tập mới nhất</p>
                </div>

                <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
                    {products.length > 0 ? (
                        products.map((product) => (
                            <div className="col" key={product.id || product.productId}>
                                {/* Truyền prop product vào ProductBox */}
                                <ProductBox product={product} />
                            </div>
                        ))
                    ) : (
                        <div className="col-12 text-center">
                            <p>Không có sản phẩm nào.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default AllProducts;