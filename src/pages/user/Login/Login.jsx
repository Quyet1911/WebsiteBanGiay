import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import './Login.css';
import { useAuth } from '@contexts/AuthContext';
import { paths } from '@routes/paths';

import { detectInputType } from '@utils/validators';

import { FaRegEyeSlash, FaEye } from 'react-icons/fa6';

const loginImageUrl = 'https://media1.popsugar-assets.com/files/thumbor/Rkym3gtfkYXuoVJ2Hupfrqtk2uo=/fit-in/1584x2376/filters:format_auto():upscale()/2019/07/24/904/n/1922729/7f95cc6c63b596ed_Fa19_NikeJoyRideProdSup_Running_Details_000807_89381.jpg';

function Login() {
    const [identifier, setIdentifier] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from || '/home';

    const [showPassword, setShowPassword] = useState(false);


    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        let cleanIdentifier = identifier.trim();

        // 1. Validate Input (Email hoặc SĐT)
        const inputType = detectInputType(cleanIdentifier);
        if (inputType === 'invalid') {
            setError('Vui lòng nhập Email hoặc Số điện thoại hợp lệ.');
            return;
        }

        if (inputType === 'phone') { // Giả sử detectInputType trả về 'phone' hoặc bạn kiểm tra regex số
            cleanIdentifier = cleanIdentifier.replace(/\s+/g, '');
        }

        // 2. Validate Mật khẩu
        if (!password) {
            setError('Vui lòng nhập mật khẩu.');
            return;
        }

        try {
            await login(cleanIdentifier, password);
            navigate(from, { replace: true });
        } catch (err) {
            console.error('Đăng nhập thất bại:', err);
            setError('Thông tin đăng nhập không chính xác.');
        }
    };

    return (
        <div className="login-container vh-100 p-0">
            <div className="row h-100 g-0">
                {/* === CỘT BÊN TRÁI (HÌNH ẢNH) === */}
                <div className="col-lg-7 d-none d-lg-flex justify-content-center align-items-center login-image-wrapper">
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
                                    className="form-control-custom"
                                    placeholder='Email hoặc số điện thoại'
                                    value={identifier}
                                    onChange={(e) => setIdentifier(e.target.value)}
                                    maxLength={100}
                                />
                            </div>

                            {/* Trường Mật khẩu */}
                            <div className="form-group mb-4 position-relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    id="password"
                                    className="form-control-custom"
                                    placeholder="Mật khẩu"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    maxLength={32}
                                />

                                <span
                                    className="password-toggle-icon"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? <FaRegEyeSlash /> : <FaEye />}
                                </span>
                            </div>


                            <div className="d-flex align-items-center justify-content-between mt-4">
                                {/* Nút Đăng nhập */}
                                <button type="submit" className="btn btn-danger btn-login w-auto">
                                    Đăng nhập
                                </button>

                                {/* Link Quên mật khẩu */}
                                <div className="d-flex">
                                    <Link to={paths.FORGOT_PASSWORD} className="forgot-password-link">
                                        Quên mật khẩu?
                                    </Link>
                                </div>
                            </div>
                        </form>

                        {/* Link Đăng ký */}
                        <p className="d-flex justify-content-around signup-link mt-4">
                            Chưa có tài khoản?
                            <Link
                                to={paths.REGISTER}
                                className="fw-bold text-dark ms-1"
                                state={{ from }}>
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