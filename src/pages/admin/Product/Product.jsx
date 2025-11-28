import React, { useState } from "react";
import styles from "./Product.module.css";

import { Link } from "react-router-dom";

import { FaSearch } from "@icons/index";

import ProductRow from "@components/admin/Products/ProductRow";

import { useProductInfo } from "@hooks/admin/products/useProductInfo";

import { paths } from "@routes/paths";

import { useProductDelete } from "@hooks/admin/products/useProductDelete";

function Product() {
    // Gọi hook lấy dữ liệu
    const {
        productInfo,
        loading: productInfoLoading,
        error: productInfoError,
        refetch
    } = useProductInfo();

    const [searchTerm, setSearchTerm] = useState("");

    const { handleDeleteProduct, isDeleting } = useProductDelete();

    const renderTableBody = () => {
        if (productInfoLoading) {
            return (
                <tr>
                    <td colSpan="6" style={{ color: "#737791", textAlign: "center" }}>Đang tải...</td>
                </tr>
            );
        }

        if (productInfoError) {
            return (
                <tr>
                    <td colSpan="6" style={{ color: "red", textAlign: "center" }}>
                        Lỗi: {productInfoError}
                    </td>
                </tr>
            );
        }

        if (!Array.isArray(productInfo) || productInfo.length === 0) {
            return (
                <tr>
                    <td colSpan="6" style={{ color: "#737791", textAlign: "center" }}>
                        Không có sản phẩm nào.
                    </td>
                </tr>
            );
        }

        // Lọc theo ô tìm kiếm
        const filteredProducts = productInfo.filter((p) =>
            p.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.productId.toLowerCase().includes(searchTerm.toLowerCase())
        );

        return filteredProducts.map((p) => (
            <ProductRow
                key={p.productId}
                id={p.productId}
                name={p.productName}
                productKind={p.productKind}
                price={p.price}
                inventory={p.sizes.reduce((total, item) => total + item.inventory, 0)}
                onDelete={() => handleDeleteProduct(p.productId, refetch)}
            />
        ));
    };

    return (
        <div className="p-1">
            <h1 className={styles.productTitle}>Sản phẩm</h1>
            <section className={`${styles.productCard} p-4 d-flex-col`}>

                {/* Thanh tìm kiếm và nút thêm */}
                <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                    <h2 className="fs-3">Danh sách sản phẩm</h2>
                    <div className="d-flex align-items-center">
                        <div className="input-group rounded-2 w-auto" style={{ maxWidth: "400px" }}>
                            <span className="input-group-text bg-white">
                                <FaSearch />
                            </span>
                            <input
                                type="text"
                                className="form-control shadow-none"
                                placeholder="Nhập tên hoặc ID sản phẩm"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />

                        </div>

                        <Link className="btn btn-success rounded-4 ms-3" to={`/admin${paths.ADMIN_PRODUCT_ADD}`}>
                            + Thêm sản phẩm
                        </Link>
                    </div>

                </div>


                <div>
                    {productInfoError && (
                        <div style={{ color: "#a50101ff", marginBottom: 10 }}>
                            {productInfoError}
                        </div>
                    )}
                    <table className={styles.productTable}>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Tên sản phẩm</th>
                                <th>Danh mục</th>
                                <th>Giá</th>
                                <th>Số lượng</th>
                                <th>Hành động</th>
                            </tr>
                        </thead>
                        <tbody>{renderTableBody()}</tbody>
                    </table>
                </div>
            </section>
        </div>
    );
}

export default Product;
