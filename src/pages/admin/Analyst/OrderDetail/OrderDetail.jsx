import React from "react";
import { Modal, Spinner, Table } from "react-bootstrap";

const formatCurrency = (amount) => {
    if (amount == null) return "---";
    return new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
    }).format(amount);
};

const formatDate = (dateString) => {
    if (!dateString) return "---";

    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;

    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();

    return `${day}/${month}/${year}`;
};


const OrderDetail = ({ show, handleClose, order, loading }) => {
    if (!show) return null;

    const customerName = order?.hoTenKhachHang;
    const phone = order?.phoneNumber || order?.soDienThoai || order?.phone;
    const address = order?.shippingAddress || order?.diaChi || order?.address;
    const orderCode = order?.orderCode || order?.maDonHang || order?.id;
    const dateCreate = order?.ngayTaoDon;

    const items = order?.items || [];

    return (
        <Modal
            show={show}
            onHide={handleClose}
            size="lg"
            backdrop={true}
            keyboard={true}
        >
            <Modal.Body
                style={{ backgroundColor: "#f5f5f7", padding: "32px" }}
            >
                {/* Tiêu đề trang */}
                <div className="mb-4">
                    <h4 className="fw-bold mb-1">Thống kê</h4>
                    <div className="text-muted">Chi tiết đơn hàng</div>
                </div>

                {loading ? (
                    <div className="d-flex justify-content-center align-items-center py-5">
                        <Spinner animation="border" />
                    </div>
                ) : !order ? (
                    <div className="text-center text-muted py-5">
                        Không có dữ liệu
                    </div>
                ) : (
                    <>
                        {/* CARD: Thông tin khách hàng */}
                        <div
                            className="bg-white rounded-3 shadow-sm p-4 mb-4"
                            style={{ borderRadius: "16px" }}
                        >
                            <div className="d-flex align-items-center mb-3">
                                <div
                                    className="d-flex justify-content-center align-items-center me-2"
                                    style={{
                                        width: 32,
                                        height: 32,
                                        borderRadius: "999px",
                                        backgroundColor: "#eef2ff",
                                    }}
                                >
                                    <span role="img" aria-label="user">
                                        👤
                                    </span>
                                </div>
                                <h5 className="mb-0 fw-semibold">
                                    Thông tin khách hàng
                                </h5>
                            </div>

                            <div className="row">
                                <div className="col-md-6">
                                    <p className="mb-1">
                                        <strong>Họ tên:</strong>{" "}
                                        {customerName || "---"}
                                    </p>

                                    <p className="mb-1">
                                        <strong>Địa chỉ:</strong>{" "}
                                        {address || "---"}
                                    </p>

                                    <p className="mb-1">
                                        <strong>Mã đơn hàng:</strong>{" "}
                                        {orderCode || "---"}
                                    </p>
                                </div>
                                <div className="col-md-6">
                                    <p className="mb-1">
                                        <strong>Số điện thoại:</strong>{" "}
                                        {phone || "---"}
                                    </p>

                                    <p className="mb-1">
                                        <strong>Ngày tạo đơn:</strong>{" "}
                                        {formatDate(dateCreate) || "---"}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* CARD: Danh sách sản phẩm */}
                        <div
                            className="bg-white rounded-3 shadow-sm p-4"
                            style={{ borderRadius: "16px" }}
                        >
                            <div className="d-flex align-items-center mb-3">
                                <div
                                    className="d-flex justify-content-center align-items-center me-2"
                                    style={{
                                        width: 32,
                                        height: 32,
                                        borderRadius: "999px",
                                        backgroundColor: "#ecfdf3",
                                    }}
                                >
                                    <span role="img" aria-label="list">
                                        📋
                                    </span>
                                </div>
                                <h5 className="mb-0 fw-semibold">
                                    Danh sách sản phẩm
                                </h5>
                            </div>

                            <div className="table-responsive">
                                <Table
                                    hover
                                    borderless
                                    className="align-middle mb-0"
                                >
                                    <thead>
                                        <tr
                                            style={{
                                                backgroundColor: "#f3f4f6",
                                            }}
                                        >
                                            <th className="text-center">ID</th>
                                            <th className="text-center">Tên sản phẩm</th>
                                            <th className="text-center">Size</th>
                                            <th className="text-center">Giá</th>
                                            <th className="text-center">
                                                Số lượng
                                            </th>
                                            <th className="text-center">Tổng tiền</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {items.map((item, idx) => (
                                            <tr key={idx}>
                                                <td className="text-center">
                                                    {item.productId || "---"}
                                                </td>

                                                <td className="text-center">
                                                    {item.productName || "---"}
                                                </td>

                                                <td className="text-center">
                                                    {item.size || "---"}
                                                </td>

                                                <td className="text-center">
                                                    {formatCurrency(
                                                        item.unitPrice ||
                                                        item.donGia
                                                    )}
                                                </td>

                                                <td className="text-center">
                                                    {item.quantity ||
                                                        item.soLuong ||
                                                        0}
                                                </td>

                                                <td className="text-center">
                                                    {formatCurrency(item.unitPrice * item.quantity) || 0}
                                                </td>
                                            </tr>
                                        ))}
                                        {items.length === 0 && (
                                            <tr>
                                                <td
                                                    colSpan={5}
                                                    className="text-center text-muted py-3"
                                                >
                                                    Không có sản phẩm nào trong
                                                    đơn này.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </Table>
                            </div>
                        </div>
                    </>
                )}
            </Modal.Body>
        </Modal>
    );
};

export default OrderDetail;
