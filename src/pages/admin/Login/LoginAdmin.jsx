import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import './LoginAdmin.css';
import { useAuth } from '@contexts/AuthContext';
import { paths } from '@routes/paths';
import { FaRegEyeSlash, FaEye } from 'react-icons/fa6';

const loginImageUrl = 'https://media1.popsugar-assets.com/files/thumbor/Rkym3gtfkYXuoVJ2Hupfrqtk2uo=/fit-in/1584x2376/filters:format_auto():upscale()/2019/07/24/904/n/1922729/7f95cc6c63b596ed_Fa19_NikeJoyRideProdSup_Running_Details_000807_89381.jpg';

function LoginAdmin() {
    const [identifier, setIdentifier] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const { loginAdmin, isAuthenticated, user } = useAuth();
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);


    useEffect(() => {
        if (isAuthenticated && user?.loaiTaiKhoan === 'Admin') {
            navigate('/admin' + paths.ADMIN_DASHBOARD);
        }
    }, [isAuthenticated, user, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        const cleanIdentifier = identifier.trim();

        if (!cleanIdentifier) {
            setError('Vui lòng nhập tài khoản.');
            return;
        }

        //Validate Mật khẩu
        if (!password) {
            setError('Vui lòng nhập mật khẩu.');
            return;
        }

        try {
            await loginAdmin(cleanIdentifier, password);
            navigate(`/admin${paths.ADMIN_DASHBOARD}`);
        } catch (err) {
            console.error('Đăng nhập Admin thất bại:', err);
            setError('Bạn không có quyền truy cập hoặc sai thông tin.');
        }
    };

    return (
        <div className="login-container vh-100 p-0">
            <div className="row h-100 g-0">
                {/* === CỘT BÊN TRÁI (HÌNH ẢNH) === */}
                <div className="col-lg-7 d-none d-lg-flex justify-content-center align-items-center login-image-wrapper">
                    <img src={loginImageUrl} alt="Sneaker Admin" className="login-image" />
                </div>

                {/* === CỘT BÊN PHẢI (FORM) === */}
                <div className="col-lg-5 d-flex justify-content-center align-items-center bg-white">
                    <div className="login-form-container">

                        <h2 className="login-title">Quản Trị Viên</h2>
                        <p className="login-subtitle mb-4">Đăng nhập vào hệ thống quản lý</p>

                        {error && (
                            <div className="alert alert-danger" role="alert">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            <div className="form-group mb-4">
                                <input
                                    type="text"
                                    className="form-control-custom"
                                    placeholder='Tài khoản quản trị (Email/SĐT)'
                                    value={identifier}
                                    onChange={(e) => setIdentifier(e.target.value)}
                                    maxLength={100}
                                />
                            </div>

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
                                <button type="submit" className="btn btn-danger btn-login w-100">
                                    Đăng nhập hệ thống
                                </button>
                            </div>
                        </form>

                    </div>
                </div>
            </div>
        </div>
    );
}

export default LoginAdmin;