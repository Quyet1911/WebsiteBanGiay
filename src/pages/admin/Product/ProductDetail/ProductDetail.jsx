import React from "react";

import { useParams, useNavigate } from "react-router-dom";

import { useProductDetail } from "@hooks/admin/products/useProductDetail";
import { useProductDelete } from "@hooks/admin/products/useProductDelete";

import ProductImageGallery from "@components/admin/Products/ProductImageGallery";
import ProductInfoDetails from "@components/admin/Products/ProductInfoDetails";

import { paths } from "@routes/paths";


function ProductDetail() {
    const { id } = useParams();
    const navigate = useNavigate();

    
    const {handleDeleteProduct} = useProductDelete();

    const {
        productDetail,
        loading: productDetailLoading,
        error: productDetailError
    } = useProductDetail(id);

    const renderContent = () => {
        if (productDetailLoading) {
            return (
                <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Đang tải...</span>
                    </div>
                </div>
            );
        }

        if (productDetailError) {
            return <p className="text-center text-danger">Lỗi: {productDetailError}</p>;
        }

        if (!productDetail) {
            return <p className="text-center text-muted">Không tìm thấy sản phẩm.</p>;
        }

        return (
            <>
                {/* Tiêu đề phụ */}
                <div className="ms-4 mt-5">
                    <h2 className="h4 mb-4">Chi Tiết Sản Phẩm : {productDetail.productName}</h2>

                    <div className="row g-4">
                        {/* === CỘT BÊN TRÁI: HÌNH ẢNH === */}
                        <div className="col-lg-5">
                            <ProductImageGallery
                                productName={productDetail.productName}
                                image={productDetail.image}
                                productImages={productDetail.productImages}
                            />
                        </div>

                        {/* === CỘT BÊN PHẢI: THÔNG TIN === */}
                        <div className="col-lg-7">
                            <ProductInfoDetails
                                product={productDetail}
                                onDelete={() => handleDeleteProduct(productDetail.productId, () => navigate(`/admin${paths.ADMIN_PRODUCTS}`))}
                            />
                        </div>
                    </div>

                    {/* Nút Quay Lại */}
                    <div className="d-flex justify-content-end mt-4">
                        <button className="btn btn-secondary rounded-5" onClick={() => navigate(`/admin${paths.ADMIN_PRODUCTS}`)}>
                            Quay lại
                        </button>
                    </div>
                </div>
            </>
        );
    };

    return (
        <div className="p-1">
            <h1 className="h3 mb-3 fw-bold">Sản phẩm</h1>
            {renderContent()}
        </div>
    );
}

export default ProductDetail;