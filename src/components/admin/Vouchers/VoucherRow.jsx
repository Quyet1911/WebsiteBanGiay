import React from 'react';
import './VoucherRow.css';

const formatDate = (dateString) => {
    if (!dateString) return '---';
    try {
        const date = new Date(dateString);
        const d = date.getDate().toString().padStart(2, '0');
        const m = (date.getMonth() + 1).toString().padStart(2, '0');
        const y = date.getFullYear();
        return `${d}.${m}.${y}`;
    } catch (e) {
        return dateString;
    }
};

const VoucherRow = ({
    id,
    discount,
    type,
    startDate,
    endDate,
    status,
    quantity,
    onEdit,
    onDelete
}) => {

    let statusKey = 'default';
    if (status === 'Còn hạn') {
        statusKey = 'active';
    } else if (status === 'Hết hạn' || status === 'Hết số lượng') {
        statusKey = 'expired';
    }

    const formatCurrency = (value) => {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);
    };

    return (
        <tr className="voucher-row">
            {/* ID */}
            <td className="voucher-cell voucher-id">
                {id || '---'}
            </td>

            {/* Giá trị giảm */}
            <td className="voucher-cell voucher-discount">
                {type === 'percent'
                    ? (discount ? `${discount}%` : '---')
                    : (discount ? formatCurrency(discount) : '---')
                }
            </td>

            {/* Thời gian */}
            <td className="voucher-cell voucher-time">
                {startDate && endDate
                    ? `${formatDate(startDate)} - ${formatDate(endDate)}`
                    : '---'
                }
            </td>

            {/* Trạng thái */}
            <td className="voucher-cell voucher-status">
                <span className={`status-badge status-${statusKey}`}>
                    {status || '---'}
                </span>
            </td>

            {/* Số lượng */}
            <td className="voucher-cell voucher-quantity d-flex justify-content-start">
                {quantity ?? '---'}
            </td>

            {/* Hành động */}
            <td className="voucher-cell voucher-actions">
                <div className="actions-buttons d-flex gap-2">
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