import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiUser, FiLock, FiShoppingBag } from 'react-icons/fi';
import { paths } from '@routes/paths';
import { useBuyHistory } from '@hooks/user/buyHistory/useBuyHistory';
import './BuyHistory.css';
import OrderDetailModal from '@pages/user/BuyHistory/OrderDetail/OrderDetailModal';

import { useCancelOrder } from '@hooks/user//buyHistory/useCancelOrder';
import RefundRequestModal from "@pages/user/BuyHistory/Refund/RefundRequestModal";
import { useCompleteOrder } from '@hooks/user/buyHistory/useCompleteOrder';

import Swal from 'sweetalert2';

const ORDER_TABS = [
  { key: "Pending", label: "Chờ xác nhận" },
  { key: "Confirmed", label: "Đã xác nhận" },
  { key: "Shipping", label: "Đang giao hàng" },
  { key: "Completed", label: "Hoàn tất" },
  { key: "Cancelled", label: "Đã hủy" },
];

const formatDate = (value) => {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString('vi-VN');
};

const formatCurrency = (value) => {
  if (value == null) return '';
  return Number(value).toLocaleString('vi-VN', {
    style: 'currency',
    currency: 'VND',
  });
};

const formatStatus = (status) => {
  if (!status) return '';
  const s = status.toString().toUpperCase();

  if (s === 'Chờ xác nhận') return 'Chờ xác nhận';
  if (s === 'Xác nhận') return 'Đã xác nhận';
  if (s === 'Đang giao hàng') return 'Đang giao hàng';
  if (s === 'Hoàn tất') return 'Giao hàng thành công';
  if (s === 'Đã hủy') return 'Đã hủy';

  return status;
};

function BuyHistory() {
  const [activeTab, setActiveTab] = useState('Pending');
  const { orders, loading, error, refetch } = useBuyHistory(activeTab);

  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [showDetail, setShowDetail] = useState(false);

  //Hủy đơn hàng
  const { cancelOrder, loading: cancelLoading } = useCancelOrder(() => {
    refetch();
  });

  const handleCancelClick = async (order) => {
    const id = order.maDonHang || order.MaDonHang;
    if (!id) return;

    // Hộp thoại xác nhận bằng SweetAlert
    const result = await Swal.fire({
      title: `Bạn có chắc chắn muốn hủy đơn ${id}?`,
      text: "Đơn hàng sẽ bị hủy.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Hủy đơn',
      cancelButtonText: 'Không',
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      reverseButtons: true,
    });

    if (!result.isConfirmed) return;

    try {
      await cancelOrder(id);

      await Swal.fire({
        title: 'Đã hủy đơn hàng',
        text: `Đơn ${id} đã được hủy thành công.`,
        icon: 'success',
        confirmButtonText: 'OK',
      });
    } catch (err) {
      await Swal.fire({
        title: 'Lỗi',
        text: 'Không thể hủy đơn hàng. Vui lòng thử lại.',
        icon: 'error',
        confirmButtonText: 'Đóng',
      });
    }
  };


  // Xác nhận đã nhận hàng
  const { completeOrder, loading: completeLoading } = useCompleteOrder(() => {
    refetch(); // cập nhật lại list sau khi đổi trạng thái => nó sẽ nhảy sang tab "Hoàn tất"
  });

  const handleCompleteClick = async (order) => {
    const id = order.maDonHang || order.MaDonHang;
    if (!id) return;

    const ok = window.confirm(
      `Xác nhận bạn đã nhận hàng cho đơn ${id}?`
    );
    if (!ok) return;

    try {
      await completeOrder(id);
      alert("Cảm ơn bạn! Đơn hàng đã được chuyển sang trạng thái Hoàn tất.");
    } catch (err) {
      alert("Không thể cập nhật trạng thái đơn hàng. Vui lòng thử lại.");
    }
  };


  //Hoàn trả
  const [showRefundModal, setShowRefundModal] = useState(false);
  const [refundOrder, setRefundOrder] = useState(null);

  const handleRefundClick = (order) => {
    setRefundOrder(order);
    setShowRefundModal(true);
  };

  const handleRefundClose = () => {
    setShowRefundModal(false);
    setRefundOrder(null);
  };

  const handleRefundSuccess = () => {
    refetch();
  };



  const handleOpenDetail = (order) => {
    const id = order.maDonHang || order.MaDonHang || order.orderId || order.id;
    setSelectedOrderId(id);
    setShowDetail(true);
  };

  const handleCloseDetail = () => {
    setShowDetail(false);
    setSelectedOrderId(null);
  };


  return (
    <div className="container profile-page-container my-4 min-vh-100">
      {/* Breadcrumb */}
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link to={paths.HOMEPAGE}>Trang chủ</Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
            Lịch sử đơn hàng
          </li>
        </ol>
      </nav>

      <div className="row">
        {/* ========== SIDEBAR TRÁI ========== */}
        <div className="col-lg-3">
          <div className="profile-sidebar">
            <h4 className="sidebar-title">Quản Lí Tài Khoản</h4>

            {/* Menu chính */}
            <ul className="sidebar-nav">
              <li>
                <Link to="/change-password">
                  <FiLock /> Đổi Mật Khẩu
                </Link>
              </li>
              <li>
                <Link to="/profile">
                  <FiUser /> Thông Tin Hồ Sơ
                </Link>
              </li>
              <li className="active">
                <Link to="/buy-history">
                  <FiShoppingBag /> Lịch sử đơn hàng
                </Link>
              </li>
            </ul>

            {/* Menu con: các trạng thái đơn (phần chuyển trang bên cạnh) */}
            <ul className="sidebar-nav order-status-nav mt-3">
              {ORDER_TABS.map((tab) => (
                <li
                  key={tab.key}
                  className={tab.key === activeTab ? 'active' : ''}
                >
                  <button
                    type="button"
                    className="order-status-btn"
                    onClick={() => setActiveTab(tab.key)}
                  >
                    {tab.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ========== NỘI DUNG PHẢI: DANH SÁCH ĐƠN ========== */}
        <div className="col-lg-9">
          <div className="profile-content-box">
            <h3 className="content-title">
              {ORDER_TABS.find((t) => t.key === activeTab)?.label ||
                'Lịch sử đơn hàng'}
            </h3>

            {loading && (
              <div className="text-center my-4">Đang tải đơn hàng...</div>
            )}

            {error && (
              <div className="alert alert-danger my-3">
                Lỗi tải danh sách đơn hàng.
              </div>
            )}

            {!loading && !error && orders.length === 0 && (
              <div className="text-center my-4">
                Không tìm thấy đơn hàng.
              </div>
            )}

            {!loading && !error && orders.length > 0 && (
              <div className="order-history-list">
                {/* Header giống hình */}
                <div className="order-history-header shadow-sm rounded bg-white text-center">
                  <div className="col-product">Mã đơn hàng</div>
                  <div className="col-date text-center">Ngày đặt</div>
                  <div className="col-total text-center">Tổng tiền</div>
                  <div className="col-status text-center">Trạng thái</div>
                  <div className="col-action text-center">Thao tác</div>
                </div>

                {/* Các dòng đơn hàng */}
                {orders.map(order => {
                  const statusLabel = order.trangThaiDonHang || order.TrangThaiDonHang;

                  const canCancel =
                    (statusLabel === "Chờ xác nhận" || statusLabel === "Xác nhận");

                  const canRefund = statusLabel === "Hoàn tất";
                  const canComplete = statusLabel === "Đang giao hàng";

                  return (
                    <div key={order.maDonHang} className="order-history-item">
                      <div className="col-product">
                        <span>{order.maDonHang}</span>
                      </div>

                      <div className="col-date text-center">
                        {formatDate(order.ngayTaoDon)}
                      </div>

                      <div className="col-total text-center">
                        {formatCurrency(order.tongTien)}
                      </div>

                      <div className="col-status text-center btn text-dark bold">
                        {order.trangThaiDonHang}
                      </div>

                      <div className="col-action text-center">
                        {canCancel && (
                          <button
                            type="button"
                            className="btn btn-error bg-danger text-white p-1 mb-1"
                            disabled={cancelLoading}
                            onClick={() => handleCancelClick(order)}
                          >
                            {cancelLoading ? "Đang hủy..." : "Hủy đơn"}
                          </button>
                        )}

                        {canComplete && (
                          <button
                            type="button"
                            className="btn btn-success text-white p-1 mb-1"
                            disabled={completeLoading}
                            onClick={() => handleCompleteClick(order)}
                          >
                            {completeLoading ? "Đang cập nhật..." : "Đã nhận"}
                          </button>
                        )}

                        {canRefund && (
                          <button
                            type="button"
                            className="btn btn-warning text-white p-1 mb-1"
                            onClick={() => handleRefundClick(order)}
                          >
                            Yêu cầu hoàn trả
                          </button>
                        )}

                        <button
                          type="button"
                          className="order-detail-link btn p-1"
                          onClick={() => handleOpenDetail(order)}
                        >
                          Xem chi tiết
                        </button>
                      </div>
                    </div>
                  )
                })}

                {showDetail && selectedOrderId && (
                  <OrderDetailModal
                    orderId={selectedOrderId}
                    open={showDetail}
                    onClose={handleCloseDetail}
                  />
                )}

                {showRefundModal && refundOrder && (
                  <RefundRequestModal
                    open={showRefundModal}
                    onClose={handleRefundClose}
                    order={refundOrder}
                    onSuccess={handleRefundSuccess}
                  />
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>

  );
}

export default BuyHistory;
