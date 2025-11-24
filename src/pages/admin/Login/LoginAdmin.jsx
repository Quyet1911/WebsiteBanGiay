import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import './LoginAdmin.css';
import { useAuth } from '@contexts/AuthContext';
import { paths } from '@routes/paths';

const loginImageUrl = 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=1000&auto=format&fit=crop&q=60';

function LoginAdmin() {
    const [identifier, setIdentifier] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const { loginAdmin, isAuthenticated, user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (isAuthenticated && user?.loaiTaiKhoan === 'Admin') {
            navigate('/admin' + paths.ADMIN_DASHBOARD);
        }
    }, [isAuthenticated, user, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        const cleanIdentifier = identifier.trim();

        if (!cleanIdentifier) {
            setError('Vui lòng nhập tài khoản.');
            return;
        }

        //Validate Mật khẩu
        if (!password) {
            setError('Vui lòng nhập mật khẩu.');
            return;
        }

        try {
            await loginAdmin(cleanIdentifier, password);
            // Đăng nhập thành công, điều hướng về trang dashboard Admin
            navigate('/admin' + paths.ADMIN_DASHBOARD);
        } catch (err) {
            console.error('Đăng nhập Admin thất bại:', err);
            setError('Bạn không có quyền truy cập hoặc sai thông tin.');
        }
    };

    return (
        <div className="login-container vh-100 p-0">
            <div className="row h-100 g-0">
                {/* === CỘT BÊN TRÁI (HÌNH ẢNH) === */}
                <div className="col-lg-7 d-none d-lg-flex justify-content-center align-items-center login-image-col">
                    <img src={loginImageUrl} alt="Sneaker Admin" className="login-image" />
                </div>

                {/* === CỘT BÊN PHẢI (FORM) === */}
                <div className="col-lg-5 d-flex justify-content-center align-items-center bg-white">
                    <div className="login-form-container">

                        <h2 className="login-title">Quản Trị Viên</h2>
                        <p className="login-subtitle mb-4">Đăng nhập vào hệ thống quản lý</p>

                        {error && (
                            <div className="alert alert-danger" role="alert">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            <div className="form-group mb-4">
                                <input
                                    type="text"
                                    className="form-control-custom"
                                    placeholder='Tài khoản quản trị (Email/SĐT)'
                                    value={identifier}
                                    onChange={(e) => setIdentifier(e.target.value)}
                                    maxLength={100}
                                />
                            </div>

                            <div className="form-group mb-4">
                                <input
                                    type="password"
                                    id="password"
                                    className="form-control-custom"
                                    placeholder='Mật khẩu'
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    maxLength={32}
                                />
                            </div>

                            <div className="d-flex align-items-center justify-content-between mt-4">
                                <button type="submit" className="btn btn-danger btn-login w-100">
                                    Đăng nhập hệ thống
                                </button>
                            </div>
                        </form>

                        {/* Đã bỏ phần Link Đăng ký vì Admin thường không tự đăng ký */}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LoginAdmin;