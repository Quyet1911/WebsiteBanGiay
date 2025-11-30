import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import './OtpCode.css';
import { paths } from '@routes/paths';

const otpImageUrl = 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=1000&auto=format&fit=crop&q=60';

function OtpCode() {
    const [otp, setOtp] = useState('');
    const location = useLocation();
    const navigate = useNavigate();
    const { email } = location.state || {}; // Lấy email từ trang trước

    useEffect(() => {
        // Nếu không có email, đẩy về forgot-password
        if (!email) {
            navigate('/forgot-password');
        }
    }, [email, navigate]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (otp.length < 6) {
            alert("Vui lòng nhập đủ 6 số OTP");
            return;
        }
        // Chuyển sang trang Reset Password kèm Email và OTP
        navigate(paths.RESET_PASSWORD, { state: { email, otp } });
    };

    return (
        <div className="otp-container container-fluid vh-100 p-0">
            <div className="row h-100 g-0">
                <div className="col-lg-7 d-none d-lg-flex justify-content-center align-items-center otp-image-col">
                    <img src={otpImageUrl} alt="Verification" className="otp-image" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div className="col-lg-5 d-flex justify-content-center align-items-center bg-white">
                    <div className="otp-form-container p-5">
                        <h2 className="otp-title mb-3">Nhập mã xác thực</h2>
                        <p className="otp-subtitle mb-4">
                            Mã OTP 6 số đã được gửi tới: <strong>{email}</strong>
                        </p>

                        <form onSubmit={handleSubmit}>
                            <div className="form-group mb-4">
                                <input
                                    type="text"
                                    className="form-control-custom form-control"
                                    placeholder='Nhập mã OTP (6 số)'
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value)}
                                    maxLength={6}
                                    required
                                />
                            </div>
                            <button type="submit" className="btn btn-danger w-100 mb-3">
                                Xác thực
                            </button>
                        </form>

                        <div className="text-center">
                            <Link to="/forgot-password" className="text-secondary">Gửi lại mã?</Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default OtpCode;