import React from 'react';
import './CustomerRow.css'; // File CSS ở ngay bên dưới

/**
 * Component CustomerRow
 * Render một hàng <tr> trong bảng quản lý tài khoản
 */
const CustomerRow = ({
    id,
    name,
    email,
    role,
    onEdit,
    onDelete
}) => {
    
    return (
        <tr className="customer-row">
            {/* ID */}
            <td className="customer-cell customer-id">
                {id || '---'}
            </td>
            
            {/* Họ tên */}
            <td className="customer-cell customer-name">
                {name || '---'}
            </td>
            
            {/* Email */}
            <td className="customer-cell customer-email">
                {email || '---'}
            </td>
            
            {/* Vai trò */}
            <td className="customer-cell customer-role">
                {role || '---'}
            </td>
            
            {/* Hành động */}
            <td className="customer-cell customer-actions">
                <div className="action-buttons">
                    <button className="customer-btn btn-edit" onClick={onEdit}>
                        Sửa
                    </button>
                    <button className="customer-btn btn-delete" onClick={onDelete}>
                        Xóa
                    </button>
                </div>
            </td>
        </tr>
    );
};

export default CustomerRow;