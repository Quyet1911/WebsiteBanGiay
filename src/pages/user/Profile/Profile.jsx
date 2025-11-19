// src/pages/user/Profile/Profile.jsx (TẠO FILE MỚI)

import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@contexts/AuthContext';
import { useProfileUser } from '@hooks/user/profile/useProfileUser'; // Hook lấy data
import { useUpdateProfile } from '@hooks/user/profile/useUpdateProfile'; // Hook cập nhật data
import './Profile.css'; // File CSS (bên dưới)
import { FiUser, FiLock, FiShoppingBag } from 'react-icons/fi'; // Icon (tùy chọn)

import { isValidBirthday, isValidPhone } from '@utils/validators';

function Profile() {
    // 1. Hooks
    const { user } = useAuth(); // Lấy thông tin user (đặc biệt là user.id)
    const { profile, loading, error, refetch } = useProfileUser(); // Hook lấy dữ liệu
    const { updateProfile, isUpdating, updateError } = useUpdateProfile(); // Hook cập nhật

    // 2. State
    const [formData, setFormData] = useState({
        tenTaiKhoan: '',
        email: '',
        phoneNumber: '',
        gender: 'Nam',
        birthday: '',
        address: '',
    });
    const [avatarFile, setAvatarFile] = useState(null);
    const [avatarPreview, setAvatarPreview] = useState(null);
    const fileInputRef = useRef(null);
    const [successMessage, setSuccessMessage] = useState('');

    // 3. Effect: Tải dữ liệu từ hook vào form
    useEffect(() => {
        if (profile && profile.tenTaiKhoan) { // Kiểm tra profile có dữ liệu
            setFormData({
                tenTaiKhoan: profile.tenTaiKhoan || '',
                email: profile.email || '',
                phoneNumber: profile.phoneNumber || '',
                gender: profile.gender || 'Nam',
                // Format ngày sinh (nếu có) để input[type=date] hiểu
                birthday: profile.birthday ? profile.birthday.split('T')[0] : '',
                address: profile.address || '',
            });
            // Giả sử profile.avatar là một URL ảnh
            setAvatarPreview(profile.avatar || null);
        }
    }, [profile]);

    // 4. Handlers
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file && file.type.startsWith("image/")) {
            setAvatarFile(file); // Lưu file
            setAvatarPreview(URL.createObjectURL(file)); // Tạo link xem trước
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSuccessMessage('');

        // 1. Tạo FormData
        const dataToSubmit = new FormData();
        dataToSubmit.append("tenTaiKhoan", formData.tenTaiKhoan);
        dataToSubmit.append("email", formData.email); // Dù disabled nhưng vẫn gửi
        dataToSubmit.append("phoneNumber", formData.phoneNumber);
        dataToSubmit.append("gender", formData.gender);
        dataToSubmit.append("birthday", formData.birthday);
        dataToSubmit.append("address", formData.address);

        if (avatarFile) { // Nếu có file ảnh mới
            dataToSubmit.append("AvatarFile", avatarFile); // Tên field này phải khớp API
        }

        // 2. Gọi hook cập nhật
        try {
            await updateProfile(user.id, dataToSubmit);
            setSuccessMessage('Cập nhật hồ sơ thành công!');
            refetch(); // Tải lại dữ liệu mới
            setAvatarFile(null); // Xóa file đã chọn
        } catch (err) {
            // Lỗi đã được in ra ở hook, ở đây chỉ cần thông báo
            console.error(err);
        }
    };

    // 5. Render
    if (loading) {
        return <div className="container my-4 text-center">Đang tải hồ sơ...</div>;
    }

    if (error) {
        return <div className="container my-4 alert alert-danger">Lỗi tải hồ sơ: {error.message}</div>;
    }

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
                            <li>
                                <Link to="/change-password">
                                    <FiLock /> Đổi Mật Khẩu
                                </Link>
                            </li>
                            <li className="active">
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
                        <h3 className="content-title">Sửa Hồ Sơ</h3>

                        {/* Thông báo thành công hoặc thất bại */}
                        {isUpdating && <div className="alert alert-info">Đang lưu...</div>}
                        {successMessage && <div className="alert alert-success">{successMessage}</div>}
                        {updateError && <div className="alert alert-danger">Lỗi: {updateError.message}</div>}

                        <form onSubmit={handleSubmit}>
                            <div className="row">
                                {/* Họ và Tên */}
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Họ và Tên</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="tenTaiKhoan"
                                        value={formData.tenTaiKhoan}
                                        onChange={handleChange}
                                        placeholder="Mai Thanh Lâm"
                                    />
                                </div>

                                {/* Giới Tính */}
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Giới Tính</label>
                                    <div className="d-flex align-items-center" style={{ height: '50px' }}>
                                        <div className="form-check form-check-inline">
                                            <input className="form-check-input" type="radio" name="gender" id="genderNam" value="Nam" checked={formData.gender === 'Nam'} onChange={handleChange} />
                                            <label className="form-check-label" htmlFor="genderNam">Nam</label>
                                        </div>
                                        <div className="form-check form-check-inline">
                                            <input className="form-check-input" type="radio" name="gender" id="genderNu" value="Nữ" checked={formData.gender === 'Nữ'} onChange={handleChange} />
                                            <label className="form-check-label" htmlFor="genderNu">Nữ</label>
                                        </div>
                                        <div className="form-check form-check-inline">
                                            <input className="form-check-input" type="radio" name="gender" id="genderKhac" value="Khác" checked={formData.gender === 'Khác'} onChange={handleChange} />
                                            <label className="form-check-label" htmlFor="genderKhac">Khác</label>
                                        </div>
                                    </div>
                                </div>

                                {/* Email */}
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Email</label>
                                    <input
                                        type="email"
                                        className="form-control"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="rimelll11@gmail.com"
                                        disabled // Email thường không cho sửa
                                    />
                                </div>

                                {/* Số Điện Thoại */}
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Số Điện Thoại</label>
                                    <input
                                        type="tel"
                                        className="form-control"
                                        name="phoneNumber"
                                        value={formData.phoneNumber}
                                        onChange={handleChange}
                                        placeholder="0836688399"
                                    />
                                </div>

                                {/* Ngày Sinh */}
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Ngày Sinh</label>
                                    <input
                                        type="date" // Dùng type="date"
                                        className="form-control"
                                        name="birthday"
                                        value={formData.birthday}
                                        onChange={handleChange}
                                        placeholder="DD/MM/YYYY"
                                    />
                                </div>

                                {/* Ảnh đại diện */}
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Ảnh đại diện</label>
                                    <button
                                        type="button"
                                        className="btn btn-outline-secondary form-control"
                                        onClick={() => fileInputRef.current && fileInputRef.current.click()}
                                        style={{ backgroundColor: '#f5f5f5', textAlign: 'left', color: '#6c757d' }}
                                    >
                                        {avatarFile ? "Chọn lại" : "Chọn hình ảnh"}
                                    </button>
                                    <input
                                        type="file"
                                        className="d-none" // Ẩn
                                        ref={fileInputRef}
                                        onChange={handleFileChange}
                                        accept="image/*"
                                    />
                                    {/* Xem trước ảnh */}
                                    {avatarPreview && (
                                        <img src={avatarPreview} alt="Xem trước" className="avatar-preview mt-2" />
                                    )}
                                </div>

                                {/* Địa chỉ */}
                                <div className="col-12 mb-3">
                                    <label className="form-label">Địa chỉ mặc định</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="address"
                                        value={formData.address}
                                        onChange={handleChange}
                                        placeholder="Số 2, ngõ 233, tổ 13, Yên Hòa, Tp Hà Nội"
                                    />
                                </div>
                            </div>

                            <div className="text-start mt-3">
                                <button type="submit" className="btn btn-danger btn-save-profile" disabled={isUpdating}>
                                    {isUpdating ? 'Đang lưu...' : 'Lưu Thay Đổi'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Profile;