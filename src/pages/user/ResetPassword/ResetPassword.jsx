import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import './ResetPassword.css'; // File CSS tùy chỉnh

// Bạn hãy thay thế bằng đường dẫn đến ảnh của mình nhé.
const resetPasswordImageUrl = 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=1000&auto=format&fit=crop&q=60';

function ResetPassword() {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    // Giả sử bạn lấy token từ URL, ví dụ: /reset-password/:token
    const { token } = useParams();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            alert("Mật khẩu xác nhận không khớp!");
            return;
        }
        // Xử lý logic đặt lại mật khẩu tại đây
        console.log('Đặt lại mật khẩu với:', { token, password });
    };

    return (
        <div className="reset-password-container container-fluid vh-100 p-0">
            <div className="row h-100 g-0">
                {/* === CỘT BÊN TRÁI (HÌNH ẢNH) === */}
                <div className="col-lg-7 d-none d-lg-flex justify-content-center align-items-center reset-password-image-col">
                    {/* CSS trong file ResetPassword.css sẽ thêm nền chấm bi */}
                    <img src={resetPasswordImageUrl} alt="Sneaker" className="reset-password-image" />
                </div>

                {/* === CỘT BÊN PHẢI (FORM) === */}
                <div className="col-lg-5 d-flex justify-content-center align-items-center bg-white">
                    <div className="reset-password-form-container">

                        <h2 className="reset-password-title">Đặt lại mật khẩu</h2>
                        <p className="reset-password-subtitle mb-4">
                            Tạo mật khẩu mới
                        </p>

                        <form onSubmit={handleSubmit}>
                            {/* Trường Mật khẩu mới */}
                            <div className="form-group mb-4">
                                <label htmlFor="password" className="form-label-custom">
                                    Nhập mật khẩu mới
                                </label>
                                <input
                                    type="password"
                                    id="password"
                                    className="form-control-custom" // Class mới
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>

                            {/* Trường Xác nhận mật khẩu mới */}
                            <div className="form-group mb-4">
                                <label htmlFor="confirmPassword" className="form-label-custom">
                                    Xác nhận mật khẩu mới
                                </label>
                                <input
                                    type="password"
                                    id="confirmPassword"
                                    className="form-control-custom" // Class mới
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    required
                                />
                            </div>

                            {/* Nút Xác nhận */}
                            <button type="submit" className="btn btn-danger btn-submit w-100 mb-4">
                                Xác nhận
                            </button>
                        </form>

                        {/* Link Quay lại */}
                        <div className="text-center">
                            <Link to="/login" className="back-to-login-link">
                                <i className="bi bi-arrow-left me-1"></i>
                                Quay lại đăng nhập
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ResetPassword;