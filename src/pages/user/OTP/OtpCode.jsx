import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './OtpCode.css'; // File CSS tùy chỉnh

// Bạn hãy thay thế bằng đường dẫn đến ảnh của mình nhé.
const otpImageUrl = 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=1000&auto=format&fit=crop&q=60';

function OtpCode() {
    const [otp, setOtp] = useState('');
    
    // Giả sử email được truyền qua state của react-router khi điều hướng
    const location = useLocation();
    const email = location.state?.email || 'email.cua.ban@example.com';

    const handleSubmit = (e) => {
        e.preventDefault();
        // Xử lý logic xác thực OTP tại đây
        console.log('Xác thực OTP:', { email, otp });
    };

    return (
        <div className="otp-container container-fluid vh-100 p-0">
            <div className="row h-100 g-0">
                {/* === CỘT BÊN TRÁI (HÌNH ẢNH) === */}
                <div className="col-lg-7 d-none d-lg-flex justify-content-center align-items-center otp-image-col">
                    {/* CSS trong file OtpCode.css sẽ thêm nền chấm bi */}
                    <img src={otpImageUrl} alt="Sneaker" className="otp-image" />
                </div>

                {/* === CỘT BÊN PHẢI (FORM) === */}
                <div className="col-lg-5 d-flex justify-content-center align-items-center bg-white">
                    <div className="otp-form-container">
                        
                        <h2 className="otp-title">Xác thực OTP</h2>
                        <p className="otp-subtitle mb-4">
                            Nhập mã được gửi trong email của bạn
                            <br />
                            (Kiểm tra cả thư mục Spam)
                        </p>

                        <form onSubmit={handleSubmit}>
                            {/* Trường Mã OTP */}
                            <div className="form-group mb-4">
                                <label htmlFor="otp" className="form-label-custom">
                                    Nhập mã OTP
                                </label>
                                <input
                                    type="text"
                                    id="otp"
                                    className="form-control-custom"
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value)}
                                    required
                                    maxLength="6"
                                />
                            </div>

                            {/* Nút Xác nhận */}
                            <button type="submit" className="btn btn-danger btn-submit w-100 mb-4">
                                Xác nhận
                            </button>
                        </form>

                        {/* Link Quay lại */}
                        <div className="text-center">
                            <p className="expiry-text">
                                Mã sẽ hết hạn trong 10 phút
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default OtpCode;