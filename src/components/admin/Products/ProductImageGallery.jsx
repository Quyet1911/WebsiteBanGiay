import React from 'react';

import { FaImage } from "../../../icons";

const ProductImageGallery = ({ productName, image, productImages }) => {
    return (
        <div className="card shadow-sm border-0 rounded-4 h-100">
            <div className="card-body p-4">
                <h5 className="card-title mb-3 d-flex align-items-center">
                    <FaImage className="me-2" />
                    Hình ảnh sản phẩm
                </h5>

                {/* Render ảnh chính */}
                {image && (
                    <div className="mb-3 p-2 bg-light rounded-3 text-center">
                        <img
                            src={image}
                            alt={productName}
                            className="img-fluid rounded-2"
                            style={{ maxHeight: '300px', objectFit: 'contain' }}
                        />
                    </div>
                )}

                {/* Render các ảnh phụ (từ mảng productImages) */}
                {productImages && productImages.length > 0 && (
                    <div className="row g-2">
                        {productImages.map((img, index) => (
                            // Lọc ra để không trùng lặp với ảnh chính
                            img.imageUrl !== image && (
                                <div key={index} className="col-4">
                                    <div className="p-2 bg-light rounded-3">
                                        <img
                                            src={img.imageUrl}
                                            alt={`${productName} - view ${index + 1}`}
                                            className="img-fluid rounded-2"
                                        />
                                    </div>
                                </div>
                            )
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductImageGallery;