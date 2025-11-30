import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '@contexts/AuthContext';
import { paths } from './paths';

// 1. Thêm prop 'adminOnly' vào đây để phân biệt route
const ProtectedRoute = ({ allowedRoles, adminOnly = false }) => {
    const { user, isAuthenticated, loading } = useAuth();

    if (loading) return <div className="text-center mt-5">Đang kiểm tra quyền truy cập...</div>;

    // 2. LOGIC ĐIỀU HƯỚNG ĐÚNG
    if (!isAuthenticated) {
        // Nếu route này dành riêng cho Admin (adminOnly=true) -> Về trang Login Admin
        if (adminOnly) {
            return <Navigate to={"/admin" + paths.ADMIN_LOGIN} replace />;
        }
        
        // Ngược lại (User thường) -> Về trang Login User
        return <Navigate to={paths.LOGIN} replace />;
    }

    // 3. Kiểm tra quyền (Roles)
    if (allowedRoles && !allowedRoles.includes(user?.loaiTaiKhoan)) {
        return <Navigate to="/unauthorized" replace />;
    }

   

    return <Outlet />;
};

export default ProtectedRoute;