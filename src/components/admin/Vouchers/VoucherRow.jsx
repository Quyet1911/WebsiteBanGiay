import React from 'react';
import './VoucherRow.css'; // Import file CSS để tạo style

/**
 * Helper function để format ngày tháng (ví dụ: 2025-11-05 -> 05.11.2025)
 * Giống như trong hình ảnh
 */
const formatDate = (dateString) => {
    if (!dateString) return '---';
    try {
        const date = new Date(dateString);
        // Lấy ngày, tháng, năm
        const d = date.getDate().toString().padStart(2, '0');
        const m = (date.getMonth() + 1).toString().padStart(2, '0');
        const y = date.getFullYear();
        return `${d}.${m}.${y}`;
    } catch (e) {
        // Trả về nguyên bản nếu không thể format
        return dateString;
    }
};

/**
 * Component VoucherRow
 * Nhận vào props là dữ liệu của 1 voucher và 2 hàm xử lý Sửa/Xóa
 */
const VoucherRow = ({
    id,
    discount,
    startDate,
    endDate,
    status,
    quantity,
    onEdit,
    onDelete
}) => {

    // Logic để xác định style cho Trạng thái
    // Bạn có thể tùy chỉnh 'status-key' dựa trên dữ liệu API của mình
    let statusKey = 'default';
    if (status === 'Còn hạn') {
        statusKey = 'active';
    } else if (status === 'Hết hạn') {
        statusKey = 'expired';
    }

    return (
        <tr className="voucher-row">
            {/* ID */}
            <td className="voucher-cell voucher-id">
                {id || '---'}
            </td>

            {/* Giảm (%) */}
            <td className="voucher-cell voucher-discount">
                {discount ? `${discount}%` : '---'}
            </td>

            {/* Thời gian */}
            <td className="voucher-cell voucher-date">
                {formatDate(startDate)} - {formatDate(endDate)}
            </td>

            {/* Trạng thái */}
            <td className="voucher-cell voucher-status">
                <span className={`status-badge status-${statusKey}`}>
                    {status || '---'}
                </span>
            </td>

            {/* Số lượng */}
            <td className="voucher-cell voucher-quantity">
                {quantity ?? '---'}
            </td>

            {/* Hành động */}
            <td className="voucher-cell voucher-actions">
                <div className="action-buttons">
                    <button className="voucher-btn btn-edit" onClick={onEdit}>
                        Sửa
                    </button>
                    <button className="voucher-btn btn-delete" onClick={onDelete}>
                        Xóa
                    </button>
                </div>
            </td>
        </tr>
    );
};

export default VoucherRow;