import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Register.css'; // File CSS tùy chỉnh
import { useAuth } from '@contexts/AuthContext';

// Bạn hãy thay thế bằng đường dẫn đến ảnh của mình nhé.
const registerImageUrl = 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=1000&auto=format&fit=crop&q=60';

function Register() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(''); // Thêm state cho lỗi

    const { register } = useAuth(); // Lấy hàm login từ context
    const navigate = useNavigate(); // Dùng để điều hướng


    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(''); // Xóa lỗi cũ
        try {
            // Gọi hàm login từ context
            await register({name, email, password});

            // Đăng ký thành công, điều hướng về trang đăng nhập
            navigate('/login');
        } catch (err) {
            console.error('Đăng ký thất bại:', err);
            setError(err.response?.data?.message || 'Đăng ký thất bại. Vui lòng thử lại.');
        }
    };

    return (
        <div className="register-container container-fluid vh-100 p-0">
            <div className="row h-100 g-0">
                {/* === CỘT BÊN TRÁI (HÌNH ẢNH) === */}
                <div className="col-lg-7 d-none d-lg-flex justify-content-center align-items-center register-image-col">
                    {/* CSS trong file Register.css sẽ thêm nền chấm bi */}
                    <img src={registerImageUrl} alt="Sneaker" className="register-image" />
                </div>

                {/* === CỘT BÊN PHẢI (FORM) === */}
                <div className="col-lg-5 d-flex justify-content-center align-items-center bg-white">
                    <div className="register-form-container">

                        <h2 className="register-title">Tạo tài khoản mới</h2>
                        <p className="register-subtitle mb-4">Điền thông tin chi tiết</p>

                        {/* Hiển thị lỗi */}
                        {error && (
                            <div className="alert alert-danger" role="alert">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            {/* Trường Họ và Tên */}
                            <div className="form-group mb-4">
                                <input
                                    type="text"
                                    id="name"
                                    className="form-control-custom"
                                    placeholder='Họ và Tên'
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </div>

                            {/* Trường Email / SĐT */}
                            <div className="form-group mb-4">
                                <input
                                    type="text"
                                    id="email"
                                    className="form-control-custom"
                                    placeholder='Email hoặc Số điện thoại'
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
                                    className="form-control-custom"
                                    placeholder='Mật khẩu'
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>

                            {/* Nút Tạo tài khoản mới */}
                            <button type="submit" className="btn btn-danger btn-register w-100 mb-3">
                                Tạo tài khoản mới
                            </button>

                            {/* Nút Google */}
                            <button
                                type="button"
                                className="btn btn-outline-secondary btn-google w-100 mb-4 d-flex justify-content-center align-items-center"
                            >
                                <i className="bi bi-google me-2"></i>
                                Liên kết với Google
                            </button>
                        </form>

                        {/* Link Đăng nhập */}
                        <p className="text-center login-link">
                            Đã có tài khoản?
                            <Link to="/login" className="fw-bold text-dark ms-1">
                                Đăng nhập
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Register;