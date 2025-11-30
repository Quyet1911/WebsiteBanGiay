import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import './ResetPassword.css';
import forgotPasswordApi from '@apis/user/forgotPasswordApi';
import { paths } from '@routes/paths';
const resetPasswordImageUrl = 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=1000&auto=format&fit=crop&q=60';

function ResetPassword() {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const navigate = useNavigate();
    const location = useLocation();

    // Lấy email và otp được truyền từ trang OTP
    const { email, otp } = location.state || {};

    useEffect(() => {
        // Nếu thiếu thông tin, quay lại quy trình
        if (!email || !otp) {
            navigate('/forgot-password');
        }
    }, [email, otp, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (password !== confirmPassword) {
            setError("Mật khẩu xác nhận không khớp!");
            return;
        }

        // Validate độ mạnh mật khẩu
        if (password.length < 8) {
            setError("Mật khẩu phải có ít nhất 8 ký tự.");
            return;
        }

        try {
            setIsLoading(true);

            const payload = {
                email: email,
                otp: otp,
                newPassword: password,
                confirmPassword: confirmPassword
            };

            const response = await forgotPasswordApi.resetPassword(payload);

            if (response.success || response.data?.success) {
                toast.success("Đặt lại mật khẩu thành công!");

                navigate(paths.LOGIN);
            }
        } catch (err) {
            console.error(err);
            const mess = err.response?.data?.message || "Lỗi hệ thống hoặc OTP đã hết hạn.";
            setError(mess);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="reset-password-container container-fluid vh-100 p-0">
            <div className="row h-100 g-0">
                <div className="col-lg-7 d-none d-lg-flex justify-content-center align-items-center reset-password-image-col">
                    <img src={resetPasswordImageUrl} alt="Sneaker" className="reset-password-image" />
                </div>

                <div className="col-lg-5 d-flex justify-content-center align-items-center bg-white">
                    <div className="reset-password-form-container">
                        <h2 className="reset-password-title">Đặt lại mật khẩu</h2>
                        <p className="reset-password-subtitle mb-4">
                            Tạo mật khẩu mới cho tài khoản {email}
                        </p>

                        {error && <div className="alert alert-danger">{error}</div>}

                        <form onSubmit={handleSubmit}>
                            <div className="form-group mb-4">
                                <label htmlFor="password" className="form-label-custom">
                                    Nhập mật khẩu mới
                                </label>
                                <input
                                    type="password"
                                    id="password"
                                    className="form-control-custom"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    disabled={isLoading}
                                />
                            </div>

                            <div className="form-group mb-4">
                                <label htmlFor="confirmPassword" className="form-label-custom">
                                    Xác nhận mật khẩu mới
                                </label>
                                <input
                                    type="password"
                                    id="confirmPassword"
                                    className="form-control-custom"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    required
                                    disabled={isLoading}
                                />
                            </div>

                            <button type="submit" className="btn btn-danger btn-submit w-100 mb-4" disabled={isLoading}>
                                {isLoading ? "Đang xử lý..." : "Xác nhận"}
                            </button>
                        </form>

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