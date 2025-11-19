import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useProductAdd } from "@hooks/admin/products/useProductAdd";
import styles from "../Product.module.css"; // Dùng chung style từ trang Product

// Import các component con
import ProductAddInfo from "@components/admin/Products/ProductAddInfo";
import ProductAddImage from "@components/admin/Products/ProductAddImage";
// Dùng lại Toast của ProductFix
import ProductFixToast from "@components/Toast";

import { isPositiveNumber } from "@utils/validators";

import { toast } from "react-toastify";

// State khởi tạo rỗng
const INITIAL_STATE = {
    productId: "",
    productName: "",
    productKind: "",
    price: "",
    quantitySell: "",
    sale: "",
    detail: "",
    size: "40", // Mặc định size 40 như trong hình
    image: null
};

function ProductAdd() {
    const navigate = useNavigate();
    const fileInputRef = useRef(null);

    // --- STATE ---
    const [product, setProduct] = useState(INITIAL_STATE);
    const [selectedImageFile, setSelectedImageFile] = useState(null);
    const [toastRendered, setToastRendered] = useState(false);
    const [toastVisible, setToastVisible] = useState(false);

    // --- HOOKS ---
    const {
        addProduct,
        isSaving,
        addError
    } = useProductAdd();

    // --- HANDLERS (Giống hệt ProductFix) ---
    const handleChange = (e) => {
        const { name, value } = e.target;
        setProduct(prev => ({ ...prev, [name]: value }));
    };

    const handleFile = (file) => {
        if (file && file.type.startsWith("image/") && file.size <= 5 * 1024 * 1024) {
            setSelectedImageFile(file);
            setProduct(prev => ({ ...prev, image: URL.createObjectURL(file) }));
        } else {
            alert("Vui lòng chọn một file ảnh (JPG, PNG, GIF) và kích thước không quá 5MB.");
            setSelectedImageFile(null);
            setProduct(prev => ({ ...prev, image: null }));
        }
    };

    const handleRemoveImage = (e) => {
        e.stopPropagation();
        setSelectedImageFile(null);
        setProduct(prev => ({ ...prev, image: null }));
    };

    // Xử lý LƯU
    const handleSave = async (e) => {
        e.preventDefault();

        // 1. Kiểm tra Tên sản phẩm
        if (!product.TenSanPham || !product.TenSanPham.trim()) {
            toast.error("Tên sản phẩm không được để trống!");
            return; // Dừng lại, không gửi API
        }

        // 2. Kiểm tra Giá (Phải là số dương > 0)
        // Lưu ý: isPositiveNumber kiểm tra > 0
        if (!isPositiveNumber(product.Gia)) {
            toast.error("Giá sản phẩm phải lớn hơn 0!");
            return;
        }

        // 3. Kiểm tra Số lượng tồn (Phải là số >= 0)
        // Ta không dùng isPositiveNumber vì nó bắt buộc > 0, trong khi tồn kho có thể bằng 0
        if (product.SoLuongTon === "" || isNaN(product.SoLuongTon) || Number(product.SoLuongTon) < 0) {
            toast.error("Số lượng tồn kho không hợp lệ (phải >= 0)!");
            return;
        }

        // 4. Kiểm tra Hãng và Loại (Nếu bắt buộc chọn)
        if (!product.MaHangSanXuat) {
            toast.error("Vui lòng chọn Hãng sản xuất!");
            return;
        }
        if (!product.MaLoai) {
            toast.error("Vui lòng chọn Loại sản phẩm!");
            return;
        }

        // 5. Kiểm tra Ảnh (Bắt buộc phải có ít nhất 1 ảnh hoặc ảnh đại diện)
        // Giả sử bạn lưu ảnh trong state là avatarImage hoặc listImages
        if (!avatarImage && (!listImages || listImages.length === 0)) {
            toast.error("Vui lòng chọn ít nhất 1 ảnh cho sản phẩm!");
            return;
        }

        try {
            // Gọi hàm từ hook
            await addProduct({
                product: product,
                selectedImageFile: selectedImageFile,
            });

            // Xử lý khi thành công (logic UI)
            console.log("Thêm sản phẩm thành công!");
            setToastRendered(true);

            setTimeout(() => setToastVisible(true), 50); // Hiển thị toast
            setTimeout(() => setToastVisible(false), 2500); // Ẩn toast
            setTimeout(() => {
                setToastRendered(false);
                navigate(`/admin/products`); // Quay về trang danh sách sản phẩm
            }, 3000); // Đợi toast ẩn rồi mới chuyển trang

        } catch (err) {
            // Xử lý khi thất bại
            console.error("Lỗi khi thêm sản phẩm:", err.response?.data || err.message);
            alert(`Lỗi khi thêm sản phẩm: ${err.response?.data?.message || err.message || "Lỗi không xác định"}`);
        }
    };

    // --- RENDER LOGIC ---
    return (
        <div className="p-1">
            {/* Tiêu đề "Sản phẩm" */}
            <h1 className={styles.productTitle}>Sản phẩm</h1>

            {/* Bọc form để nút submit hoạt động */}
            <form onSubmit={handleSave} className="row g-4">

                {/* === CỘT BÊN TRÁI: THÔNG TIN SẢN PHẨM === */}
                <div className="col-lg-7">
                    <ProductAddInfo
                        product={product}
                        handleChange={handleChange}
                        addError={addError}
                    />
                </div>

                {/* === CỘT BÊN PHẢI: HÌNH ẢNH VÀ NÚT LƯU === */}
                <div className="col-lg-5">
                    <ProductAddImage
                        productImage={product.image}
                        handleFile={handleFile}
                        onRemoveImage={handleRemoveImage}
                        isSaving={isSaving}
                        fileInputRef={fileInputRef}
                    />
                </div>
            </form>

            {/* Nút Quay Lại */}
            <div className="d-flex justify-content-end mt-4">
                <button className="btn btn-secondary rounded-5" onClick={() => navigate(-1)}>
                    Quay lại
                </button>
            </div>

            {/* === TOAST THÀNH CÔNG === */}
            {toastRendered && (
                <ProductFixToast
                    show={toastVisible}
                    message="Thêm sản phẩm thành công!"
                />
            )}
        </div>
    );
}

export default ProductAdd;