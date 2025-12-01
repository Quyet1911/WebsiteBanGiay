import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import './Register.css';
import { useAuth } from '@contexts/AuthContext';
import { detectInputType, isValidPassword } from '@utils/validators';
import { toast } from 'react-toastify';
import { FaRegEyeSlash, FaEye } from 'react-icons/fa6';
import { paths } from '@routes/paths';


const registerImageUrl = 'https://media1.popsugar-assets.com/files/thumbor/Rkym3gtfkYXuoVJ2Hupfrqtk2uo=/fit-in/1584x2376/filters:format_auto():upscale()/2019/07/24/904/n/1922729/7f95cc6c63b596ed_Fa19_NikeJoyRideProdSup_Running_Details_000807_89381.jpg';

function Register() {
    const [name, setName] = useState('');
    const [identifier, setIdentifier] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const { register } = useAuth();
    const navigate = useNavigate();
    const from = location.state?.from || '/login';

    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        const cleanName = name.trim();
        const cleanIdentifier = identifier.trim();

        // 1. Validate Name
        if (!name.trim()) {
            setError("Vui lòng nhập họ và tên.");
            return;
        }
        if (cleanName.length > 50) {
            setError("Họ và tên không được vượt quá 50 ký tự.");
            return;
        }

        // 2. Validate Input (Email hoặc SĐT)
        if (cleanIdentifier.length > 100) {
            setError("Email hoặc Số điện thoại không được vượt quá 100 ký tự.");
            return;
        }
        const inputType = detectInputType(cleanIdentifier);
        if (inputType === 'invalid') {
            setError("Vui lòng nhập Email hoặc Số điện thoại hợp lệ.");
            return;
        }

        // 3. Validate Mật khẩu
        if (password.length > 32) {
            setError("Mật khẩu không được vượt quá 50 ký tự.");
            return;
        }
        if (!isValidPassword(password)) {
            setError("Mật khẩu phải từ 6 ký tự trở lên");
            return;
        }

        //4. Phân loại và gán giá trị cho biến email và soDienThoai
        let email = '';
        let soDienThoai = '';

        if (inputType === 'email') {
            email = cleanIdentifier;
            soDienThoai = '';
        } else {
            soDienThoai = cleanIdentifier;
            email = '';
        }

        try {
            await register({
                tenTaiKhoan: cleanName,
                matKhau: password,
                email: email,
                soDienThoai: soDienThoai,
            });

            navigate(from, { replace: true });
        } catch (err) {
            console.error(err);
            setError(
                err.response?.data?.message ||
                "Đăng ký thất bại. Vui lòng thử lại."
            );
        }
    };


    return (
        <div className="register-container container-fluid vh-100 p-0">
            <div className="row h-100 g-0">
                {/* === CỘT BÊN TRÁI (HÌNH ẢNH) === */}
                <div className="col-lg-7 d-none d-lg-flex justify-content-center align-items-center">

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
                                    maxLength={50}
                                />
                            </div>

                            {/* Trường Email / SĐT */}
                            <div className="form-group mb-4">
                                <input
                                    type="text"
                                    className="form-control-custom"
                                    placeholder='Email hoặc Số điện thoại'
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

                            {/* Nút Tạo tài khoản mới */}
                            <button type="submit" className="btn btn-danger btn-register w-100 mb-3">
                                Tạo tài khoản mới
                            </button>
                        </form>

                        {/* Link Đăng nhập */}
                        <p className="text-center login-link">
                            Đã có tài khoản?
                            <Link
                                to={paths.LOGIN}
                                className="fw-bold text-dark ms-1"
                                state={{ from }}>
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