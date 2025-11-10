import React from 'react';
import './stats.css';

const displayNumber = (num) => {
  if (num === null || num === undefined) return '0';
  return num.toLocaleString('vi-VN'); // Format theo kiểu Việt Nam
};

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