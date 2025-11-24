import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@contexts/AuthContext';
import { useProfileUser } from '@hooks/user/profile/useProfileUser';
import { useUpdateProfile } from '@hooks/user/profile/useUpdateProfile';
import './Profile.css';
import { FiUser, FiLock, FiShoppingBag } from 'react-icons/fi';
import { toast } from 'react-toastify';

import { paths } from '@routes/paths';

function Profile() {
    // 1. Hooks
    const { profile, loading, error, refetch } = useProfileUser();
    const { updateProfile, isUpdating } = useUpdateProfile();

    // 2. State
    const [formData, setFormData] = useState({
        tenTaiKhoan: '',
        email: '',
        phoneNumber: '',
        gender: '',
        birthday: '',
        address: '',
    });
    const [avatarFile, setAvatarFile] = useState(null);
    const [avatarPreview, setAvatarPreview] = useState(null);
    const fileInputRef = useRef(null);

    // 3. Effect: Tải dữ liệu từ hook vào form
    useEffect(() => {
        // Kiểm tra profile có dữ liệu thực sự không (không chỉ là object rỗng {})
        if (profile && Object.keys(profile).length > 0) {

            // Hàm an toàn để xử lý ngày tháng
            const safeFormatDate = (dateValue) => {
                if (!dateValue) return '';
                // Nếu backend trả về DateOnly "yyyy-MM-dd", ta dùng luôn
                if (typeof dateValue === 'string') {
                    // Nếu có chữ T (DateTime cũ) thì cắt, không thì giữ nguyên
                    return dateValue.includes('T') ? dateValue.split('T')[0] : dateValue;
                }
                return '';
            };

            setFormData({
                // Dùng toán tử ?. để an toàn tuyệt đối nếu key không khớp (hoa/thường)
                tenTaiKhoan: profile.tenTaiKhoan || profile.TenTaiKhoan || '',
                email: profile.email || profile.Email || '',

                // Map key: Backend (SoDienThoai) -> Frontend (phoneNumber)
                phoneNumber: profile.soDienThoai || profile.SoDienThoai || '',

                // Map key: Backend (GioiTinh) -> Frontend (gender)
                gender: profile.gioiTinh || profile.GioiTinh || 'Nam',

                // Xử lý ngày sinh an toàn cho cả DateOnly và DateTime
                birthday: safeFormatDate(profile.ngaySinh || profile.NgaySinh),

                address: profile.address || profile.Address || '',
            });

            setAvatarPreview(profile.anh || profile.Anh || null);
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

    // Hàm convert ngày từ yyyy-MM-dd (HTML) sang dd/MM/yyyy (Backend C#)
    const convertDateToBackendFormat = (dateString) => {
        if (!dateString) return null;
        const [year, month, day] = dateString.split('-');
        return `${day}/${month}/${year}`;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const payload = {
            tenTaiKhoan: formData.tenTaiKhoan,
            soDienThoai: formData.phoneNumber,
            gioiTinh: formData.gender,
            ngaySinh: convertDateToBackendFormat(formData.birthday),
            address: formData.address
        };

        try {
            // Gọi API update với JSON payload
            await updateProfile(payload);
            toast.success("Cập nhật hồ sơ thành công!");
            refetch();
        } catch (err) {
            console.error("Lỗi update:", err);
            toast.error("Có lỗi xảy ra, vui lòng thử lại!");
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
                    <li className="breadcrumb-item"><Link to={paths.HOMEPAGE}>Trang chủ</Link></li>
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
                                        readOnly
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