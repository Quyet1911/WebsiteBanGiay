import React from 'react';
import './ProductRow.css'; // Import CSS riêng cho component này
import { Link } from 'react-router-dom';

// --- Các hàm helper để format dữ liệu (giữ lại ở đây) ---
const formatCurrency = (num) => {
    try {
        // Định dạng tiền tệ VNĐ (ví dụ: "$34.295" trong hình có vẻ là VND được định dạng kiểu Mỹ)
        // Nếu bạn muốn hiển thị chuẩn VND thì dùng 'vi-VN' và 'VND'
        // Để khớp với hình (dấu chấm phân cách hàng nghìn, không có đơn vị rõ ràng như $),
        // chúng ta có thể format số và thêm "$ "
        if (typeof num === 'number') {
            return `$${num.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
        }
        return num || '---'; // Trả về giá trị gốc nếu không phải số, hoặc '---'
    } catch {
        return `$${Number(num || 0).toLocaleString('en-US')}`;
    }
};

const isBlank = (v) => v === undefined || v === null || v === "" || v === "---";
const toDash = (v) => (isBlank(v) ? "---" : v);
// --------------------------------------------------------

/**
 * Component render 1 HÀNG (<tr>) của bảng sản phẩm.
 * @param {object} props
 * @param {string} props.id - ID sản phẩm (ví dụ: "NH108KQ").
 * @param {string} props.name - Tên sản phẩm (ví dụ: "Nike 1").
 * @param {string} props.category - Danh mục (ví dụ: "Giày Nam").
 * @param {number} props.price - Giá tiền.
 * @param {number} props.quantity - Số lượng.
 * @param {Function} props.onEdit - Hàm xử lý khi nhấn Sửa.
 * @param {Function} props.onDelete - Hàm xử lý khi nhấn Xóa.
 * @param {Function} props.onView - Hàm xử lý khi nhấn Xem.
 */
const ProductRow = ({ id, name, category, price, quantity, toFix, onDelete, toDetail }) => {
    return (
        <tr className="product-row-tr"> {/* Thêm class cho hàng để dễ styling */}
            <td className="product-row-id"><strong>{toDash(id)}</strong></td>
            <td className="product-row-name">{toDash(name)}</td>
            <td className="product-row-category">{toDash(category)}</td>
            <td className="product-row-price">{formatCurrency(price)}</td>
            <td className="product-row-quantity">{toDash(quantity)}</td>
            <td className="product-row-actions">
                <div className="product-row-buttons"> {/* Container cho các nút */}
                    <Link
                        className="product-row-btn product-row-btn-edit"
                        to={toFix}
                    >
                        Sửa
                    </Link>
                    <Link
                        className="product-row-btn product-row-btn-delete"
                        onClick={() => onDelete(id)}
                    >
                        Xóa
                    </Link>
                    <Link
                        className="product-row-btn product-row-btn-view"
                        to={toDetail}
                    >
                        Xem sản phẩm
                    </Link>
                </div>
            </td>
        </tr>
    );
};

export default ProductRow;