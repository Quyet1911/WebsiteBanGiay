import React, { useState } from 'react';
// Import các hook và component vừa tạo
import useOrderDetail from '@hooks/admin/analyst/useOrderDetail';
import OrderDetail from "@pages/admin/Analyst/OrderDetail/OrderDetail";
import { Button } from 'react-bootstrap'; // Hoặc icon Eye từ thư viện icon

const OrdersTableComponent = ({ orders }) => { // Component chứa bảng orders
  // 1. Khai báo hook
  const { orderDetail, loadingDetail, getOrderDetail, clearOrderDetail } = useOrderDetail();
  const [showModal, setShowModal] = useState(false);

  // 2. Hàm xử lý khi nhấn nút xem
  const handleViewDetail = (orderId) => {
    setShowModal(true);
    getOrderDetail(orderId);
  };

  // 3. Hàm đóng modal
  const handleCloseModal = () => {
    setShowModal(false);
    clearOrderDetail();
  };

  return (
    <>
      <div className="table-responsive">
        <table className="table table-hover align-middle">
          <thead>
            <tr>
              <th>Mã ĐH</th>
              <th>Khách hàng</th>
              <th>Ngày đặt</th>
              <th>Tổng tiền</th>
              <th>Trạng thái</th>
              {/* THÊM CỘT NÀY */}
              <th className="text-center">Chi tiết</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td>#{order.id}</td>
                <td>{order.fullName}</td>
                <td>{new Date(order.orderDate).toLocaleDateString('vi-VN')}</td>
                <td>{order.totalAmount.toLocaleString()} đ</td>
                <td>
                  <span className={`badge bg-${order.status === 'Completed' ? 'success' : 'warning'}`}>
                    {order.status}
                  </span>
                </td>

                {/* THÊM NÚT XEM CHI TIẾT */}
                <td className="text-center">
                  <Button
                    variant="outline-primary"
                    size="sm"
                    onClick={() => handleViewDetail(order.id)}
                    title="Xem chi tiết"
                  >
                    <i className="fa-regular fa-eye"></i> Xem
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 4. Nhúng Modal OrderDetail vào cuối component */}
      <OrderDetail
        show={showModal}
        handleClose={handleCloseModal}
        order={orderDetail}
        loading={loadingDetail}
      />
    </>
  );
};

export default OrdersTableComponent;