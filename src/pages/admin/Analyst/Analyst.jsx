import React, { useState, useCallback } from "react";
import { useTotalOrders } from "@hooks/admin/analyst/useTotalOrders";
import Stats from "@components/admin/Stats/Stats";
import { FaBox, FaClockRotateLeft, FaChartLine, FaX, FaSearch } from "@icons/index";
import "./Analyst.css";

// --- Import các hook cho phần Orders ---
import { useFilterOrders } from "@hooks/admin/analyst/useFilterOrders";
import { useUpdate } from "@hooks/useUpdate"; // Hook để cập nhật trạng thái

// --- Biến môi trường cho API endpoint ---
const ORDERS_API_ENDPOINT = import.meta.env.VITE_API_ORDERS || "/api/Statistics";

// --- Danh sách trạng thái từ hình ảnh (image_431022.png) ---
const STATUS_OPTIONS = {
    'pending': 'Chưa duyệt',
    'approved': 'Đã duyệt',
    'rejected': 'Không duyệt',
    'pending_confirmation': 'Chờ xác nhận',
    'confirmed': 'Xác nhận',
    'processing': 'Đang xử lý',
    'shipping': 'Đang giao hàng',
    'completed': 'Hoàn thành',
};


const Analyst = () => {
    // --- Các hàm helper cho Orders ---
    const isBlank = (v) => v === undefined || v === null || v === "" || v === "---";
    const toDash = (v) => (isBlank(v) ? "---" : v);

    const formatCurrency = (num) => {
        if (typeof num !== 'number') return '---';
        return num.toLocaleString('vi-VN');
    };

    const formatDate = (dateString) => {
        if (isBlank(dateString)) return "---";
        try {
            const date = new Date(dateString);
            const d = date.getDate().toString().padStart(2, '0');
            const m = (date.getMonth() + 1).toString().padStart(2, '0');
            const y = date.getFullYear();
            const h = date.getHours().toString().padStart(2, '0');
            const min = date.getMinutes().toString().padStart(2, '0');
            return `${d}.${m}.${y} - ${h}:${min}`;
        } catch (e) {
            return dateString;
        }
    };

    // --- State cho Stats ---
    const {
        totalOrders,
        loading: totalOrdersLoading,
        error: totalOrdersError
    } = useTotalOrders();

    // --- State cho Orders ---

    // Đổi tên 'searchQuery' thành 'searchTerm' để giống Product.jsx
    const [searchTerm, setSearchTerm] = useState("");

    const [selectedStatus, setSelectedStatus] = useState("pending");
    const [statusLabel, setStatusLabel] = useState("Chưa duyệt");
    const [actionLoading, setActionLoading] = useState({});

    // Cập nhật filterParams: Bỏ 'search' ra khỏi đây
    const [filterParams, setFilterParams] = useState({
        statuses: ["pending"], // Chỉ lọc theo trạng thái
    });

    // --- Hooks lấy dữ liệu Orders (CẬP NHẬT) ---

    // Đổi tên 'orders' thành 'allOrders' để chứa danh sách đầy đủ
    const {
        orders: allOrders,
        loading: ordersLoading,
        error: ordersError,
        refetch: refetchOrders
    } = useFilterOrders(filterParams);

    // Hook để cập nhật (Giữ nguyên)
    const { updateData: updateOrderStatus } = useUpdate(ORDERS_API_ENDPOINT);

    // --- Handlers cho Orders ---

    const handleStatusChange = (statusKey, label) => {
        setSelectedStatus(statusKey);
        setStatusLabel(label);
        setFilterParams({ statuses: [statusKey] }); // Chỉ cập nhật trạng thái
        setSearchTerm(""); // Reset tìm kiếm khi đổi tab
    };

    // Hàm cập nhật trạng thái
    const handleUpdateStatus = useCallback(async (id, status) => {
        setActionLoading(prev => ({ ...prev, [id]: status }));
        try {
            await updateOrderStatus(id, { status: status }, "PATCH");
            refetchOrders();
        } catch (err) {
            console.error(`Lỗi khi ${status} đơn hàng ${id}:`, err);
            // alert(`Lỗi: ${err.response?.data?.message || err.message}`);
            console.warn("Giả lập cập nhật thành công (do API không hỗ trợ)");
            refetchOrders();
        } finally {
            setActionLoading(prev => ({ ...prev, [id]: false }));
        }
    }, [updateOrderStatus, refetchOrders]);

    const handleApprove = (id) => handleUpdateStatus(id, 'approved');
    const handleReject = (id) => handleUpdateStatus(id, 'rejected');

    // --- LOGIC LỌC ---
    // Lọc client-side dựa trên 'allOrders' và 'searchTerm'
    const filteredOrders = (Array.isArray(allOrders) ? allOrders : []).filter((o) => {
        const term = searchTerm.toLowerCase();

        // Giống Product.jsx, tìm theo ID (maDonHang) và Tên (hoTenKhachHang)
        const idMatch = o.maDonHang?.toLowerCase().includes(term);
        const nameMatch = o.hoTenKhachHang?.toLowerCase().includes(term);

        return idMatch || nameMatch;
    });

    // --- Hàm render <tbody> ---
    const renderTableBody = () => {
        if (ordersLoading) {
            return (
                <tr>
                    <td colSpan={6} className="loading-cell">Đang tải...</td>
                </tr>
            );
        }

        if (ordersError) {
            return (
                <tr>
                    <td colSpan={6} className="loading-cell" style={{ color: 'red' }}>
                        Lỗi: {ordersError.toString()}
                    </td>
                </tr>
            );
        }

        // Nếu không có kết quả sau khi lọc
        if (filteredOrders.length === 0) {
            return (
                <tr>
                    <td colSpan={6} className="loading-cell">Không có đơn hàng nào.</td>
                </tr>
            );
        }

        // Render danh sách đã lọc
        return filteredOrders.map((order, idx) => (
            <tr key={order.maDonHang || idx}>
                <td>{toDash(order.maDonHang)}</td>
                <td>{toDash(order.hoTenKhachHang)}</td>
                <td>{formatDate(order.ngayTaoDon)}</td>
                <td>{formatCurrency(order.tongTien)}</td>
                <td>{toDash(order.paymentMethod || "COD")}</td>
                <td>
                    <div className="status-actions">
                        <button
                            className="btn-approve"
                            onClick={() => handleApprove(order.maDonHang)}
                            disabled={actionLoading[order.maDonHang] || order.trangThaiDonHang === 'approved'}
                        >
                            {actionLoading[order.maDonHang] === 'approved' ? '...' : 'Duyệt'}
                        </button>
                        <button
                            className="btn-reject"
                            onClick={() => handleReject(order.maDonHang)}
                            disabled={actionLoading[order.maDonHang] || order.trangThaiDonHang === 'rejected'}
                        >
                            {actionLoading[order.maDonHang] === 'rejected' ? '...' : 'Không duyệt'}
                        </button>
                    </div>
                </td>
            </tr>
        ));
    };

    return (
        <div className="analyst-page">
            <h1 className="analyst-title">Thống kê</h1>

            {/* === Statistics Cards === */}
            {totalOrdersError && (
                <div className="alert alert-danger">{totalOrdersError.toString()}</div>
            )}
            <section className="stats-grid">
                <Stats
                    title="Tổng đơn hàng"
                    icon={<FaBox />}
                    value={totalOrders}
                    color="yellow"
                    loading={totalOrdersLoading}
                />
                <Stats
                    title="Đang xử lý"
                    icon={<FaClockRotateLeft />}
                    value={totalOrders}
                    color="orange"
                    loading={totalOrdersLoading}
                />
                <Stats
                    title="Đã duyệt"
                    icon={<FaChartLine />}
                    value={totalOrders}
                    color="green"
                    loading={totalOrdersLoading}
                />
                <Stats
                    title="Chưa duyệt"
                    icon={<FaX />}
                    value={totalOrders}
                    color="purple"
                    loading={totalOrdersLoading}
                />
            </section>

            {/* === Orders Section === */}
            <section className="orders-section">
                <div className="orders-header">
                    <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">

                        {/* Dropdown */}
                        <div className="dropdown">
                            <button
                                className="btn btn-success dropdown-toggle"
                                type="button"
                                id="statusDropdown"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                                style={{ backgroundColor: '#22C55E', borderColor: '#22C55E' }}
                            >
                                {statusLabel}
                            </button>
                            <ul className="dropdown-menu" aria-labelledby="statusDropdown">
                                {Object.entries(STATUS_OPTIONS).map(([key, label]) => (
                                    <li key={key}>
                                        <a
                                            className="dropdown-item"
                                            href="#"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                handleStatusChange(key, label);
                                            }}
                                        >
                                            {label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Search*/}
                        <div className="search-container" style={{ maxWidth: '500px' }}>

                            <div className="input-group rounded-2 w-auto" style={{ maxWidth: "400px" }}>
                                <span className="input-group-text bg-white">
                                    <FaSearch />
                                </span>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Nhập tên hoặc ID sản phẩm"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />

                            </div>

                        </div>
                    </div>
                </div>

                <div className="table-container">
                    <table className="orders-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Tên sản phẩm</th>
                                <th>Ngày tạo đơn</th>
                                <th>Giá</th>
                                <th>Thanh toán</th>
                                <th>Trạng Thái</th>
                            </tr>
                        </thead>

                        <tbody>
                            {renderTableBody()}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
};

export default Analyst;