import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './ForgotPassword.css'; // File CSS tùy chỉnh

// Bạn hãy thay thế bằng đường dẫn đến ảnh của mình nhé.
const forgotPasswordImageUrl = 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=1000&auto=format&fit=crop&q=60';

function ForgotPassword() {
    const [email, setEmail] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // Xử lý logic gửi email/OTP tại đây
        console.log('Gửi yêu cầu reset mật khẩu cho:', email);
    };

    return (
        <div className="forgot-password-container container-fluid vh-100 p-0">
            <div className="row h-100 g-0">
                {/* === CỘT BÊN TRÁI (HÌNH ẢNH) === */}
                <div className="col-lg-7 d-none d-lg-flex justify-content-center align-items-center forgot-password-image-col">
                    {/* CSS trong file ForgotPassword.css sẽ thêm nền chấm bi */}
                    <img src={forgotPasswordImageUrl} alt="Sneaker" className="forgot-password-image" />
                </div>

                {/* === CỘT BÊN PHẢI (FORM) === */}
                <div className="col-lg-5 d-flex justify-content-center align-items-center bg-white">
                    <div className="forgot-password-form-container">
                        
                        <h2 className="forgot-password-title">Quên mật khẩu ?</h2>
                        <p className="forgot-password-subtitle mb-4">
                            Nhập email bạn đã đăng ký để đặt lại mật khẩu.
                        </p>

                        <form onSubmit={handleSubmit}>
                            {/* Trường Email */}
                            <div className="form-group mb-4">
                                <input
                                    type="email"
                                    id="email"
                                    className="form-control-custom"
                                    placeholder='Nhập email tại đây'
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>

                            {/* Nút Gửi liên kết */}
                            <button type="submit" className="btn btn-danger btn-submit w-100 mb-4">
                                Gửi liên kết / Mã OTP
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

export default ForgotPassword;