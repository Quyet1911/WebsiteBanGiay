import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '@contexts/AuthContext';

/**
 * Component này sẽ kiểm tra xem user đã đăng nhập chưa.
 * Nếu đã đăng nhập, cho phép render component con (Outlet).
 * Nếu chưa, điều hướng về trang /login.
 */
const ProtectedRoute = ({ adminOnly = false }) => {
    const { isAuthenticated, user } = useAuth();

    if (!isAuthenticated) {
        // User chưa đăng nhập
        return <Navigate to="/login" replace />;
    }

    if (adminOnly && user?.loaiTaiKhoan !== 'Admin') {
        // User đã đăng nhập nhưng không phải Admin
        // Điều hướng về trang chủ (hoặc trang "Không có quyền truy cập")
        return <Navigate to="/" replace />;
    }

    // Đã đăng nhập và có quyền
    return <Outlet />;
};

export default ProtectedRoute;