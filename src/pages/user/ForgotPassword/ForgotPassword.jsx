// src/pages/user/ForgotPassword/ForgotPassword.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './ForgotPassword.css';
import authApi from '../../../apis/authApi'; // Import API
import { isValidEmail } from '../../../utils/validators';

// Ảnh minh họa
const forgotPasswordImageUrl = 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=1000&auto=format&fit=crop&q=60';

function ForgotPassword() {
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!email.trim()) {
            setError('Vui lòng nhập địa chỉ email.');
            return;
        }

        // 1. Validate Email
        if (!isValidEmail(email)) {
            setError("Vui lòng nhập địa chỉ email hợp lệ.");
            return;
        }

        try {
            setIsLoading(true);

            // 2. Gọi API gửi OTP
            await authApi.forgotPassword(email);

            // 3. Thành công -> Chuyển hướng sang trang OTP
            navigate('/otp-code', { state: { email: email } });

        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || "Có lỗi xảy ra, vui lòng thử lại.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="forgot-password-container container-fluid vh-100 p-0">
            <div className="row h-100 g-0">
                {/* Cột trái: Hình ảnh */}
                <div className="col-lg-7 d-none d-lg-flex justify-content-center align-items-center forgot-password-image-col">
                    <img src={forgotPasswordImageUrl} alt="Sneaker" className="forgot-password-image" />
                </div>

                {/* Cột phải: Form */}
                <div className="col-lg-5 d-flex justify-content-center align-items-center bg-white">
                    <div className="forgot-password-form-container">
                        <h2 className="forgot-password-title">Quên mật khẩu?</h2>
                        <p className="forgot-password-subtitle mb-4">
                            Nhập email bạn đã đăng ký để nhận mã OTP.
                        </p>

                        {error && <div className="alert alert-danger">{error}</div>}

                        <form onSubmit={handleSubmit}>
                            <div className="form-group mb-4">
                                <input
                                    type="email"
                                    className="form-control-custom"
                                    placeholder='Nhập email tại đây'
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    disabled={isLoading}
                                />
                            </div>

                            <button
                                type="submit"
                                className="btn btn-danger btn-submit w-100 mb-4"
                                disabled={isLoading}
                            >
                                {isLoading ? 'Đang gửi...' : 'Gửi mã OTP'}
                            </button>
                        </form>

                        <div className="text-center">
                            <Link to="/login" className="back-to-login-link">
                                <i className="bi bi-arrow-left me-1"></i> Quay lại đăng nhập
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ForgotPassword;