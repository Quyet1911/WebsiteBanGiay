import React from 'react';
import './stats.css';
import { Currency } from 'lucide-react';

const displayNumber = (num) => {
  if (num === null || num === undefined) return '0';
  return num.toLocaleString('vi-VN'); // Format theo kiểu Việt Nam
};

/**
 * Một component Card để hiển thị thông tin thống kê.
 * @param {object} props
 * @param {string} props.title - Tiêu đề của thẻ (ví dụ: "Tổng người dùng")
 * @param {React.ReactNode} props.icon - Icon hiển thị (ví dụ: "👤" hoặc <UserIcon />)
 * @param {number} props.value - Giá trị số để hiển thị
 * @param {string} [props.color='purple'] - Màu sắc của icon (ví dụ: 'purple', 'blue', 'green')
 * @param {boolean} [props.loading=false] - Trạng thái loading
 */
function Stats({ title, icon, value, color = 'purple', loading = false }) {
  return (
    <div className="stat-card">
      {/* Thêm className động dựa trên prop 'color' */}
      <div className={`icon-container ${color}`}>
        {icon}
      </div>
      <div className="stat-info">
        <h3>{title}</h3>
        <p>
          {/* Kiểm tra 'loading'. Nếu loading, hiển thị '...'.
            Nếu không, gọi hàm displayNumber để format giá trị 'value'
          */}
          {loading ? '...' : displayNumber(value)}
        </p>
      </div>
    </div>
  );
}

// Luôn export default với tên component đã viết hoa
export default Stats;