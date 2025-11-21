import React, { createContext, useContext, useState, useEffect } from 'react';
import authApi from '@apis/authApi';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true); // Thêm state loading

    // Hàm này sẽ chạy khi app tải lần đầu
    useEffect(() => {
        const checkCurrentUser = async () => {
            const token = localStorage.getItem('token');
            if (token) {
                try {
                    // Đã có token, gọi API để lấy thông tin user
                    const response = await authApi.getProfile(); //
                    setUser(response.data.account || response.data);
                    setIsAuthenticated(true);
                } catch (error) {
                    // Token hỏng hoặc hết hạn
                    console.error("Failed to fetch profile", error);
                    localStorage.removeItem('token');
                }
            }
            setLoading(false);
        };

        checkCurrentUser();
    }, []);

    const login = async (identifier, password) => {
        const response = await authApi.login({ email: identifier, matKhau: password });
        const { token, account } = response.data;

        // Lưu token vào localStorage
        localStorage.setItem('token', token);

        // Cập nhật state
        setUser(account);
        setIsAuthenticated(true);

        return response.data; // Trả về data để component xử lý (vd: điều hướng)
    };

    const register = async (userData) => {
        // API đăng ký không trả về token, chỉ đăng ký
        await authApi.register(userData);
    };

    const logout = async () => {
        try {
            await authApi.logout(); //
        } catch (error) {
            console.error("Logout API failed, logging out client-side", error);
        }

        // Xóa token và reset state
        localStorage.removeItem('token');
        setUser(null);
        setIsAuthenticated(false);
    };

    // Nếu đang loading, không render children
    if (loading) {
        return <div>Loading application...</div>; // Hoặc một spinner toàn trang
    }

    return (
        <AuthContext.Provider value={{ user, isAuthenticated, login, register, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

// Hook tùy chỉnh để dễ dàng sử dụng context
export const useAuth = () => {
    return useContext(AuthContext);
};