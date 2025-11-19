// src/pages/user/ChangePassword/ChangePassword.jsx (File mới)

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useChangePassword } from '@hooks/user/profile/useChangePassword';
import { FiUser, FiLock, FiShoppingBag } from 'react-icons/fi';
import './ChangePassword.css'; // File CSS (bên dưới)

import { isValidPassword } from '@utils/validators';


function ChangePassword() {
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const { changePassword, isLoading, error, success } = useChangePassword();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!currentPassword || !newPassword || !confirmPassword) {
            setError('Vui lòng điền đầy đủ thông tin.');
            return;
        }

        if (!isValidPassword(newPassword)) {
            setError('Mật khẩu mới phải từ 6 ký tự trở lên.');
            return;
        }

        if (newPassword !== confirmPassword) {
            setError('Mật khẩu xác nhận không khớp.');
            return;
        }

        if (currentPassword === newPassword) {
            setError('Mật khẩu mới không được trùng với mật khẩu hiện tại.');
            return;
        }

        await changePassword(currentPassword, newPassword, confirmPassword);
    };

    return (
        <div className="container profile-page-container my-4 min-vh-100">
            {/* Breadcrumb */}
            <nav aria-label="breadcrumb">
                <ol className="breadcrumb">
                    <li className="breadcrumb-item"><Link to="/home">Trang chủ</Link></li>
                    <li className="breadcrumb-item active" aria-current="page">Tài Khoản</li>
                </ol>
            </nav>

            <div className="row">
                {/* === CỘT TRÁI (SIDEBAR) === */}
                <div className="col-lg-3">
                    <div className="profile-sidebar">
                        <h4 className="sidebar-title">Quản Lí Tài Khoản</h4>
                        <ul className="sidebar-nav">
                            <li className="active"> {/* Active ở đây */}
                                <Link to="/change-password">
                                    <FiLock /> Đổi Mật Khẩu
                                </Link>
                            </li>
                            <li> {/* Bỏ active */}
                                <Link to="/profile">
                                    <FiUser /> Thông Tin Hồ Sơ
                                </Link>
                            </li>
                            <li>
                                <Link to="/orders">
                                    <FiShoppingBag /> Đơn mua hàng
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* === CỘT PHẢI (FORM) === */}
                <div className="col-lg-9">
                    <div className="profile-content-box">
                        <h3 className="content-title">Đổi Mật Khẩu</h3>

                        {/* Thông báo */}
                        {isLoading && <div className="alert alert-info">Đang xử lý...</div>}
                        {success && <div className="alert alert-success">Đổi mật khẩu thành công!</div>}
                        {error && <div className="alert alert-danger">{error.message}</div>}

                        <form onSubmit={handleSubmit}>
                            <div className="row">
                                <div className="col-lg-8">
                                    {/* Mật khẩu hiện tại */}
                                    <div className="mb-3">
                                        <label className="form-label">Mật khẩu hiện tại</label>
                                        <input
                                            type="password"
                                            className="form-control"
                                            value={currentPassword}
                                            onChange={(e) => setCurrentPassword(e.target.value)}
                                            placeholder="Mật khẩu hiện tại"
                                            required
                                        />
                                    </div>

                                    {/* Mật khẩu mới */}
                                    <div className="mb-3">
                                        <label className="form-label">Mật khẩu mới</label>
                                        <input
                                            type="password"
                                            className="form-control"
                                            value={newPassword}
                                            onChange={(e) => setNewPassword(e.target.value)}
                                            placeholder="Mật khẩu mới"
                                            required
                                        />
                                    </div>

                                    {/* Xác nhận mật khẩu mới */}
                                    <div className="mb-3">
                                        <label className="form-label">Xác nhận mật khẩu mới</label>
                                        <input
                                            type="password"
                                            className="form-control"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            placeholder="Xác nhận mật khẩu mới"
                                            required
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="text-start mt-3">
                                <button type="submit" className="btn btn-danger btn-save-profile" disabled={isLoading}>
                                    {isLoading ? 'Đang lưu...' : 'Lưu Thay Đổi'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ChangePassword;