import React from 'react';
import './Orders.css'; 

const Orders = ({ item }) => {
  // Bóc tách dữ liệu từ prop 'item' cho dễ đọc
  const { iconUrl, title, address, timestamp, id, price } = item;

  // Hàm xử lý khi nhấn nút (bạn có thể truyền hàm này qua props)
  const handleDeliverClick = () => {
    console.log(`Đang xử lý item: ${id} - ${title}`);
    // Thêm logic xử lý của bạn ở đây (ví dụ: gọi API)
  };

  return (
    <div className="delivery-item-container">
      {/* Cột 1: Icon và Tên sản phẩm */}
      <div className="item-column item-details">
        <img src={iconUrl} alt={title} className="item-icon" />
        <span className="item-title">{title}</span>
      </div>

      {/* Cột 2: Địa chỉ */}
      <div className="item-column item-address">
        {address}
      </div>

      {/* Cột 3: Thời gian */}
      <div className="item-column item-timestamp">
        {timestamp}
      </div>

      {/* Cột 4: ID */}
      <div className="item-column item-id">
        {id}
      </div>

      {/* Cột 5: Giá */}
      <div className="item-column item-price">
        {price}
      </div>

      {/* Cột 6: Nút Bấm */}
      <div className="item-column item-action">
        <button className="deliver-button" onClick={handleDeliverClick}>
          Delive
        </button>
      </div>
    </div>
  );
};

export default Orders;