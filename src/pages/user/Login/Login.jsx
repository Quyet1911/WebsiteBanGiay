import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Login.css';
import { useAuth } from '@contexts/AuthContext';

const loginImageUrl = 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=1000&auto=format&fit=crop&q=60';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const { login } = useAuth(); // Lấy hàm login từ context
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(''); // Xóa lỗi cũ
        try {
            // Gọi hàm login từ context
            await login(email, password);

            // Đăng nhập thành công, điều hướng về trang chủ
            navigate('/home');
        } catch (err) {
            console.error('Đăng nhập thất bại:', err);
            setError(err.response?.data?.message || 'Email hoặc mật khẩu không chính xác.');
        }
    };

    return (
        <div className="login-container vh-100 p-0">
            <div className="row h-100 g-0">
                {/* === CỘT BÊN TRÁI (HÌNH ẢNH) === */}
                <div className="col-lg-7 d-none d-lg-flex justify-content-center align-items-center login-image-col">
                    {/* * CSS trong file Login.css sẽ thêm nền chấm bi màu xám
                      * giống như trong hình ảnh bạn cung cấp.
                    */}
                    <img src={loginImageUrl} alt="Sneaker" className="login-image" />
                </div>

                {/* === CỘT BÊN PHẢI (FORM) === */}
                <div className="col-lg-5 d-flex justify-content-center align-items-center bg-white">
                    <div className="login-form-container">

                        <h2 className="login-title">Đăng nhập</h2>
                        <p className="login-subtitle mb-4">Điền thông tin chi tiết</p>

                        {/* Hiển thị lỗi */}
                        {error && (
                            <div className="alert alert-danger" role="alert">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            {/* Trường Email / SĐT */}
                            <div className="form-group mb-4">
                                <input
                                    type="text"
                                    id="email"
                                    className="form-control-custom" // Class tùy chỉnh
                                    placeholder='Email hoặc số điện thoại'
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>

                            {/* Trường Mật khẩu */}
                            <div className="form-group mb-4">
                                <input
                                    type="password"
                                    id="password"
                                    className="form-control-custom" // Class tùy chỉnh
                                    placeholder='Mật khẩu'
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="d-flex align-items-center justify-content-between mt-4">
                                {/* Nút Đăng nhập */}
                                <button type="submit" className="btn btn-danger btn-login w-auto">
                                    Đăng nhập
                                </button>

                                {/* Link Quên mật khẩu */}
                                <div className="d-flex">
                                    <Link to="/forgot-password" className="forgot-password-link">
                                        Quên mật khẩu?
                                    </Link>
                                </div>
                            </div>
                        </form>

                        {/* Link Đăng ký */}
                        <p className="d-flex justify-content-around signup-link mt-4">
                            Chưa có tài khoản?
                            <Link to="/signup" className="fw-bold text-dark ms-1">
                                Đăng ký
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>


    );
}

export default Login;