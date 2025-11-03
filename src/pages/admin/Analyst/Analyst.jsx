import React, { useEffect, useState, useMemo } from "react";
import "./Analyst.css";

const Analyst = () => {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [searchQuery, setSearchQuery] = useState("");
    const [actionLoading, setActionLoading] = useState({});
    const [stats, setStats] = useState({
        totalOrders: 0,
        processing: 0,
        approved: 0,
        pending: 0
    });
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        fetchData();
    }, []);

    const filteredOrders = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        if (!q) return orders;
        return orders.filter((order) =>
            [order.id, order.productName].some((v) => 
                String(v).toLowerCase().includes(q)
            )
        );
    }, [orders, searchQuery]);

    const formatCurrency = (num) => {
        try {
            return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(num || 0);
        } catch {
            return `${Number(num || 0).toLocaleString()} VND`;
        }
    };

    const isBlank = (v) => v === undefined || v === null || v === "" || v === "---";
    const toDash = (v) => (isBlank(v) ? "---" : v);

    const handleApprove = async (orderId) => {
        if (!orderId) return;
        
        setActionLoading(prev => ({ ...prev, [orderId]: 'approve' }));
        
        try {
            const API_URL = import.meta.env.VITE_ADMIN_ANALYST_API || "/api/admin/analyst";
            const res = await fetch(`${API_URL}/orders/${orderId}/approve`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            
            if (!res.ok) throw new Error(`Failed to approve order: ${res.status}`);
            
            // Update local state
            setOrders(prev => prev.map(order => 
                order.id === orderId 
                    ? { ...order, status: 'approved' }
                    : order
            ));
            
            // Refresh stats
            await fetchData();
            
        } catch (err) {
            console.error('Error approving order:', err);
            setError(`Không thể duyệt đơn hàng ${orderId}`);
        } finally {
            setActionLoading(prev => ({ ...prev, [orderId]: null }));
        }
    };

    const handleReject = async (orderId) => {
        if (!orderId) return;
        
        setActionLoading(prev => ({ ...prev, [orderId]: 'reject' }));
        
        try {
            const API_URL = import.meta.env.VITE_ADMIN_ANALYST_API || "/api/admin/analyst";
            const res = await fetch(`${API_URL}/orders/${orderId}/reject`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            
            if (!res.ok) throw new Error(`Failed to reject order: ${res.status}`);
            
            // Update local state
            setOrders(prev => prev.map(order => 
                order.id === orderId 
                    ? { ...order, status: 'rejected' }
                    : order
            ));
            
            // Refresh stats
            await fetchData();
            
        } catch (err) {
            console.error('Error rejecting order:', err);
            setError(`Không thể từ chối đơn hàng ${orderId}`);
        } finally {
            setActionLoading(prev => ({ ...prev, [orderId]: null }));
        }
    };

    const fetchData = async () => {
        const controller = new AbortController();
        const API_URL = import.meta.env.VITE_ADMIN_ANALYST_API || "/api/admin/analyst";

        try {
            setLoading(true);
            setError("");
            const res = await fetch(API_URL, { signal: controller.signal });
            if (!res.ok) throw new Error(`Request failed: ${res.status}`);
            const data = await res.json();
            
            if (data?.stats) setStats(data.stats);
            if (Array.isArray(data?.orders)) setOrders(data.orders);
        } catch (err) {
            if (err.name !== "AbortError") {
                setStats({ totalOrders: 0, processing: 0, approved: 0, pending: 0 });
                setOrders([]);
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="analyst-page">
            <h1 className="analyst-title">Thống kê</h1>

            {/* Statistics Cards */}
            <section className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon yellow">
                        📦
                    </div>
                    <div className="stat-info">
                        <h3>Tổng đơn hàng</h3>
                        <p>{loading ? "..." : stats.totalOrders.toLocaleString()}</p>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon orange">
                        ⏰
                    </div>
                    <div className="stat-info">
                        <h3>Đang xử lí</h3>
                        <p>{loading ? "..." : stats.processing.toLocaleString()}</p>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon green">
                        📈
                    </div>
                    <div className="stat-info">
                        <h3>Đã duyệt</h3>
                        <p>{loading ? "..." : stats.approved.toLocaleString()}</p>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon gray">
                        ❌
                    </div>
                    <div className="stat-info">
                        <h3>Chưa duyệt</h3>
                        <p>{loading ? "..." : stats.pending.toLocaleString()}</p>
                    </div>
                </div>
            </section>

            {/* Orders Section */}
            <section className="orders-section">
                <div className="orders-header">
                    <div className="search-container">
                        <div className="search">
                            <span className="search-icon">🔍</span>
                            <input
                                type="text"
                                placeholder="Nhập mã đơn hàng"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <button className="btn-search">Tìm kiếm</button>
                    </div>
                </div>

                <div className="table-container">
                    {error && (
                        <div className="error-message">{error}</div>
                    )}
                    
                    <table className="orders-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Tên sản phẩm</th>
                                <th>Danh mục</th>
                                <th>Giá</th>
                                <th>Số lượng</th>
                                <th>Trạng Thái</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan={6} className="loading-cell">Đang tải...</td>
                                </tr>
                            ) : filteredOrders.length === 0 ? (
                                <tr>
                                    <td>---</td>
                                    <td>---</td>
                                    <td>---</td>
                                    <td>---</td>
                                    <td>---</td>
                                    <td>---</td>
                                </tr>
                            ) : (
                                filteredOrders.map((order, idx) => (
                                    <tr key={order.id || idx}>
                                        <td>{toDash(order.id)}</td>
                                        <td>
                                            <div className="product-cell">
                                                {!isBlank(order.productImage) && (
                                                    <img 
                                                        src={order.productImage} 
                                                        alt={toDash(order.productName)} 
                                                        className="product-image"
                                                    />
                                                )}
                                                <div className="product-info">
                                                    <div className="product-name">{toDash(order.productName)}</div>
                                                    <div className="product-location">{toDash(order.location)}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>{toDash(order.category)}</td>
                                        <td>{isBlank(order.price) ? "---" : formatCurrency(order.price)}</td>
                                        <td>{isBlank(order.quantity) ? "---" : order.quantity.toLocaleString()}</td>
                                        <td>
                                            <div className="status-actions">
                                                <button 
                                                    className="btn-approve"
                                                    onClick={() => handleApprove(order.id)}
                                                    disabled={actionLoading[order.id] === 'approve' || order.status === 'approved'}
                                                >
                                                    {actionLoading[order.id] === 'approve' ? '...' : 'Duyệt'}
                                                </button>
                                                <button 
                                                    className="btn-reject"
                                                    onClick={() => handleReject(order.id)}
                                                    disabled={actionLoading[order.id] === 'reject' || order.status === 'rejected'}
                                                >
                                                    {actionLoading[order.id] === 'reject' ? '...' : 'Không duyệt'}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
};

export default Analyst;
