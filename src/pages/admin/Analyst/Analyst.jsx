import React, { useState, useMemo } from "react";
import { useTotalOrders } from "@hooks/admin/analyst/useStatisticOrders";
import Stats from "@components/admin/Stats/Stats";
import { FaBox, FaClockRotateLeft, FaChartLine, FaX, FaSearch } from "@icons/index";
import "./Analyst.css";

// --- Import các hook cho phần Orders ---
import { useFilterOrders } from "@hooks/admin/analyst/useFilterOrders";
import { useStatusAction } from "@hooks/admin/analyst/useStatusActions";

import OrderRow from "@components/admin/OrderRow/OrderRow";

// --- Import Detail ---
import useOrderDetail from "@hooks/admin/analyst/useOrderDetail";
import OrderDetail from "@pages/admin/Analyst/OrderDetail/OrderDetail";

//---Refund---
import RefundReasonModal from "@pages/admin/Analyst/RefundReasonModal/RefundReasonModal";
import { useRefundApproval } from "@hooks/admin/analyst/useRefundApproval";
import Swal from "sweetalert2";



// --- Danh sách trạng thái từ hình ảnh ---
const STATUS_OPTIONS = {
    'all': 'Tất cả',
    'Chờ xác nhận': 'Chờ xác nhận',
    'Xác nhận': 'Đã xác nhận',
    'Đang giao hàng': 'Đang giao hàng',
    'Hoàn tất': 'Hoàn tất',
    'Đã hủy': 'Đã hủy',
    'Chờ xác nhận hoàn trả': 'Chờ xác nhận hoàn trả',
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
        pendingOrders,
        completedOrders,
        cancelledOrders,
        loading: statisticOrdersLoading,
        error: statisticOrdersError,
        refetch: refetchStatisticOrders,
    } = useTotalOrders();

    // --- Detail ---
    const [showDetail, setShowDetail] = useState(false);

    const {
        orderDetail,
        loadingDetail,
        getOrderDetail,
        clearOrderDetail
    } = useOrderDetail();

    const handleViewDetail = async (orderId) => {
        if (!orderId) return;
        await getOrderDetail(orderId);
        setShowDetail(true);
    };

    const handleCloseDetail = () => {
        setShowDetail(false);
        clearOrderDetail();
    };

    // --- Refund Reason Modal ---
    const [showRefundReason, setShowRefundReason] = useState(false);
    const [refundOrder, setRefundOrder] = useState(null);

    const handleOpenRefundReason = (order) => {
        setRefundOrder(order);
        setShowRefundReason(true);
    };

    const handleCloseRefundReason = () => {
        setRefundOrder(null);
        setShowRefundReason(false);
    };

    // --- State Filter & Search ---
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedStatusKey, setSelectedStatusKey] = useState("all");
    const [statusLabel, setStatusLabel] = useState("Tất cả");

    // --- Chuẩn bị Params để gọi API ---
    const filterParams = useMemo(() => {
        const params = {
            page: 1,
            pageSize: 100,
            sort: 'date',
            desc: true
        };

        // Nếu chọn status cụ thể (khác all) thì thêm vào params
        if (selectedStatusKey !== 'all') {
            params.statuses = [selectedStatusKey];
        }
        return params;
    }, [selectedStatusKey]);

    // --- Hooks lấy dữ liệu Orders ---

    const {
        orders: fetchedOrders,
        loading: ordersLoading,
        error: ordersError,
        refetch: refetchOrdersRaw,
    } = useFilterOrders(filterParams);

    const refetchAll = () => {
        refetchOrdersRaw();    
        refetchStatisticOrders();  
    };

    // --- Handler chọn tab trạng thái ---
    const handleStatusChange = (statusKey, label) => {
        setSelectedStatusKey(statusKey);
        setStatusLabel(label);
        setSearchTerm("");
    };

    // --- Logic tìm kiếm ---
    const displayedOrders = useMemo(() => {
        let data = Array.isArray(fetchedOrders) ? fetchedOrders : [];
        if (!searchTerm) return data;

        const term = searchTerm.toLowerCase();
        return data.filter((o) => {
            const idMatch = o.maDonHang?.toLowerCase().includes(term);
            const nameMatch = o.hoTenKhachHang?.toLowerCase().includes(term);
            return idMatch || nameMatch;
        });
    }, [fetchedOrders, searchTerm]);

    // --- Helper render Badge màu sắc cho trạng thái ---
    const renderStatusBadge = (status) => {
        let colorClass = "bg-secondary";

        switch (status) {
            case 'Chờ xác nhận': colorClass = "bg-warning"; break;
            case 'Xác nhận': colorClass = "bg-success"; break;
            case 'Hoàn tất': colorClass = "bg-info text-white"; break;
            case 'Đang giao hàng': colorClass = "bg-primary"; break;
            case 'Đã hủy': colorClass = "bg-danger"; break;
            default: break;
        }

        // Dịch sang tiếng Việt để hiển thị
        const displayLabel = STATUS_OPTIONS[status] || status;

        return (
            <span className={`badge ${colorClass} px-3 py-2 rounded-pill`}>
                {displayLabel}
            </span>
        );
    };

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

        if (displayedOrders.length === 0) {
            return <tr><td colSpan={6} className="text-center py-4">Không tìm thấy đơn hàng nào.</td></tr>;
        }

        // Render danh sách đã lọc
        return displayedOrders.map((order, idx) => (
            <OrderRow
                key={order.maDonHang || idx}
                order={order}
                toDash={toDash}
                formatDate={formatDate}
                formatCurrency={formatCurrency}
                renderStatusBadge={renderStatusBadge}
                confirmOrder={confirmOrder}
                shipOrder={shipOrder}
                refetchOrders={refetchAll}
                actionLoading={actionLoading}
                onViewDetail={handleViewDetail}
                onShowRefundReason={handleOpenRefundReason}
                onApproveRefund={handleApproveRefund}
                onRejectRefund={handleRejectRefund}
            />
        ));



    };

    // ---- Chuyển trạng thái ----
    const {
        confirmOrder,
        shipOrder,
        loading: actionLoading,
        error: actionError
    } = useStatusAction();


    //Refund
    const {
        approveRefund,
        rejectRefund,
        loading: refundActionLoading,
    } = useRefundApproval();

    const combinedActionLoading = actionLoading || refundActionLoading;

    const handleApproveRefund = async (order) => {
        const id = order.maDonHang || order.orderId || order.idDonHang;
        if (!id) return;

        const ok = window.confirm(`Chấp nhận hoàn trả cho đơn ${id}?`);
        if (!ok) return;

        try {
            const result = await approveRefund(id);
            Swal.fire({
                icon: "success",
                title: "Đã chấp nhận hoàn trả",
                text: result?.message || "",
                toast: true,
                position: "top-end",
                showConfirmButton: false,
                timer: 1500,
                timerProgressBar: true,
            });
            refetchAll();
        } catch (err) {
            Swal.fire({
                icon: "error",
                title: "Lỗi",
                text: err?.message || "Không thể chấp nhận hoàn trả.",
            });
        }
    };

    const handleRejectRefund = async (order) => {
        const id = order.maDonHang || order.orderId || order.idDonHang;
        if (!id) return;

        const ok = window.confirm(`Từ chối hoàn trả cho đơn ${id}?`);
        if (!ok) return;

        try {
            const result = await rejectRefund(id);
            Swal.fire({
                icon: "success",
                title: "Đã từ chối hoàn trả",
                text: result?.message || "",
                toast: true,
                position: "top-end",
                showConfirmButton: false,
                timer: 1500,
                timerProgressBar: true,
            });
            refetchAll();
        } catch (err) {
            Swal.fire({
                icon: "error",
                title: "Lỗi",
                text: err?.message || "Không thể từ chối hoàn trả.",
            });
        }
    };



    return (
        <div className="analyst-page">
            <h1 className="analyst-title">Thống kê</h1>

            {/* === Statistics Cards === */}
            {statisticOrdersError && (
                <div className="alert alert-danger">{statisticOrdersError.toString()}</div>
            )}
            <section className="stats-grid">
                <Stats
                    title="Tổng đơn hàng"
                    icon={<FaBox />}
                    value={totalOrders}
                    color="yellow"
                    loading={statisticOrdersLoading}
                />
                <Stats
                    title="Chờ xác nhận"
                    icon={<FaClockRotateLeft />}
                    value={pendingOrders}
                    color="orange"
                    loading={statisticOrdersLoading}
                />
                <Stats
                    title="Đã hoàn tất"
                    icon={<FaChartLine />}
                    value={completedOrders}
                    color="green"
                    loading={statisticOrdersLoading}
                />
                <Stats
                    title="Đã hủy"
                    icon={<FaX />}
                    value={cancelledOrders}
                    color="purple"
                    loading={statisticOrdersLoading}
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
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                                style={{ backgroundColor: '#22C55E', borderColor: '#22C55E' }}
                            >
                                {statusLabel}
                            </button>

                            <ul className="dropdown-menu" aria-labelledby="statusDropdown">
                                {Object.entries(STATUS_OPTIONS).map(([key, label]) => (
                                    <li key={key}>
                                        <button
                                            className="dropdown-item"
                                            onClick={() => handleStatusChange(key, label)}
                                        >
                                            {label}
                                        </button>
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
                                <th>Mã đơn hàng</th>
                                <th>Khách hàng</th>
                                <th>Ngày tạo đơn</th>
                                <th>Tổng tiền</th>
                                <th>Trạng Thái</th>
                                <th>Hành động</th>
                            </tr>
                        </thead>

                        <tbody>
                            {renderTableBody()}
                        </tbody>
                    </table>
                </div>

                <OrderDetail
                    show={showDetail}
                    handleClose={handleCloseDetail}
                    order={orderDetail}
                    loading={loadingDetail}
                />

                <RefundReasonModal
                    open={showRefundReason}
                    onClose={handleCloseRefundReason}
                    order={refundOrder}
                />


            </section>
        </div>
    );
};

export default Analyst;