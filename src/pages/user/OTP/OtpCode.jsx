// src/pages/user/OTP/OtpCode.jsx
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './OtpCode.css';
import authApi from '../../../apis/authApi';

function OtpCode() {
    const [otp, setOtp] = useState('');
    const [error, setError] = useState('');
    const [resendCountdown, setResendCountdown] = useState(30); // Đếm ngược gửi lại

    const navigate = useNavigate();
    const location = useLocation();

    // Lấy email được truyền từ trang ForgotPassword
    const email = location.state?.email;

    // Nếu không có email (truy cập trực tiếp link), đẩy về trang quên mật khẩu
    useEffect(() => {
        if (!email) {
            navigate('/forgot-password');
        }
    }, [email, navigate]);

    // Logic đếm ngược nút gửi lại
    useEffect(() => {
        if (resendCountdown > 0) {
            const timer = setTimeout(() => setResendCountdown(resendCountdown - 1), 1000);
            return () => clearTimeout(timer);
        }
    }, [resendCountdown]);

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validate OTP sơ bộ (ví dụ: phải đủ 6 ký tự)
        if (!otp || otp.trim().length < 6) {
            setError("Mã OTP phải có ít nhất 6 ký tự.");
            return;
        }

        // CHUYỂN HƯỚNG sang trang Đặt lại mật khẩu
        // Mang theo: Email và OTP để gọi API reset
        navigate('/reset-password', {
            state: {
                email: email,
                otp: otp
            }
        });
    };

    const handleResendOtp = async () => {
        try {
            setResendCountdown(30); // Reset đếm ngược
            await authApi.forgotPassword(email); // Gọi lại API gửi OTP
            alert("Đã gửi lại mã OTP vào email của bạn.");
        } catch (err) {
            alert("Không thể gửi lại mã: " + (err.response?.data?.message || "Lỗi mạng"));
        }
    };

    return (
        <div className="otp-container container-fluid vh-100 d-flex justify-content-center align-items-center bg-light">
            <div className="otp-form-box p-4 bg-white rounded shadow-sm" style={{ maxWidth: '400px', width: '100%' }}>
                <h3 className="text-center mb-3 fw-bold">Xác thực OTP</h3>
                <p className="text-center text-muted mb-4">
                    Mã xác thực đã được gửi tới: <strong>{email}</strong>
                </p>

                {error && <div className="alert alert-danger py-2">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <input
                            type="text"
                            className="form-control text-center fw-bold"
                            style={{ letterSpacing: '4px', fontSize: '1.2rem' }}
                            placeholder="NHẬP MÃ OTP"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value.toUpperCase())}
                            maxLength={6}
                        />
                    </div>

                    <button type="submit" className="btn btn-danger w-100 mb-3">
                        Xác nhận
                    </button>
                </form>

                <div className="text-center">
                    <p className="mb-0 text-muted" style={{ fontSize: '0.9rem' }}>
                        Bạn chưa nhận được mã? <br />
                        {resendCountdown > 0 ? (
                            <span className="text-danger fw-bold">Gửi lại sau {resendCountdown}s</span>
                        ) : (
                            <button
                                onClick={handleResendOtp}
                                className="btn btn-link text-decoration-none p-0 fw-bold"
                            >
                                Gửi lại mã
                            </button>
                        )}
                    </p>
                </div>
            </div>
        </div>
    );
}

export default OtpCode;