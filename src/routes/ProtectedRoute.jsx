import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '@contexts/AuthContext';
import { paths } from './paths';

const ProtectedRoute = ({ allowedRoles }) => {
    const { user, isAuthenticated, loading } = useAuth();

    // 1. Nếu đang load context, hiển thị Loading thay vì trang trắng
    if (loading) return <div className="text-center mt-5">Đang kiểm tra quyền truy cập...</div>;

    // 2. Nếu chưa đăng nhập -> Đá về login
    if (!isAuthenticated) return <Navigate to={"/admin" + paths.ADMIN_LOGIN} replace />;

    // 3. Nếu đăng nhập rồi nhưng không phải Admin -> Đá về trang 403 hoặc Home
    if (allowedRoles && !allowedRoles.includes(user?.loaiTaiKhoan)) {
        return <Navigate to="/unauthorized" replace />;
    }

    return <Outlet />;
};

export default ProtectedRoute;