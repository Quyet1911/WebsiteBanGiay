import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./ProductAdd.module.css";
import { useProductAdd } from "@hooks/admin/products/useProductAdd";
import ProductAddInfo from "@components/admin/Products/ProductAddInfo";
import ProductAddImage from "@components/admin/Products/ProductAddImage";
import { paths } from "@routes/paths";

function ProductAdd() {
    const navigate = useNavigate();
    const fileInputRef = useRef(null);

    const {
        product,
        imagePreview,
        isSaving,
        addError,
        handleChange,
        handleFile,
        handleRemoveImage,
        handleSave
    } = useProductAdd();

    return (
        <div className="p-1">
            <h1 className={styles.productTitle}>Thêm Sản phẩm</h1>

            <form onSubmit={handleSave} className="row g-4">
                <div className="col-lg-7">
                    <ProductAddInfo
                        product={product}
                        handleChange={handleChange}
                        addError={addError}
                    />
                </div>

                <div className="col-lg-5">
                    <ProductAddImage
                        productImage={imagePreview}
                        handleFile={handleFile}
                        onRemoveImage={handleRemoveImage}
                        isSaving={isSaving}
                        fileInputRef={fileInputRef}
                    />
                </div>
            </form>

            <div className="d-flex justify-content-end mt-4">
                <button
                    className="btn btn-secondary rounded-5"
                    onClick={() => navigate(`/admin${paths.ADMIN_PRODUCTS}`)}
                    disabled={isSaving}
                >
                    Quay lại
                </button>
            </div>
        </div>
    );
}

export default ProductAdd;