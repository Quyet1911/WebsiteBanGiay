import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom"; // 1. Import useNavigate
import "./Navbar.css";
import logo from "../../../assets/logo.jpg";
import { useAuth } from "@contexts/AuthContext"; // 2. Import useAuth
import { paths } from "@routes/paths";

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

    // 3. Lấy trạng thái xác thực và hàm logout
    const { isAuthenticated, logout } = useAuth();
    const navigate = useNavigate(); // Hook để điều hướng

    const handleToggle = () => setIsMenuOpen(!isMenuOpen);
    const handleClose = () => setIsMenuOpen(false);

    const handleUserMenuToggle = () => setIsUserMenuOpen((prev) => !prev);
    const handleUserMenuClose = () => setIsUserMenuOpen(false);

    // 4. Tạo hàm xử lý đăng xuất
    const handleLogout = async () => {
        handleClose(); // Đóng menu (nếu đang ở mobile)
        handleUserMenuClose(); //Dóng dropdown user menu nếu đang mở
        try {
            await logout(); // Gọi hàm logout từ Context
            navigate("/login"); // Điều hướng về trang đăng nhập
        } catch (error) {
            console.error("Lỗi khi đăng xuất:", error);
            // Xử lý lỗi (nếu cần)
        }
    };

    return (
        <nav id="navbar" className="navbar sticky-top bg-white shadow-sm">
            <div className="container">
                {/* Logo */}
                <Link to="/home" className="logo d-flex align-items-center" onClick={handleClose}>
                    <img src={logo} alt="Logo" className="logo-img" />
                </Link>

                {/* Mobile Toggle */}
                <button className="mobile-toggle" onClick={handleToggle}>
                    <i className="bi bi-list"></i>
                </button>

                {/* === 5. CẬP NHẬT NAVIGATION MENU === */}
                <ul className={`nav-menu ${isMenuOpen ? "active" : ""}`} id="navMenu">
                    {/* Các link luôn hiển thị */}
                    <li className="nav-item">
                        <NavLink to={paths.HOMEPAGE} className="nav-link" onClick={handleClose}>
                            Trang chủ
                        </NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink to={paths.CONTACT} className="nav-link" onClick={handleClose}>
                            Liên hệ
                        </NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink to={paths.ABOUT} className="nav-link" onClick={handleClose}>
                            Giới thiệu
                        </NavLink>
                    </li>

                    {/* Dùng toán tử 3 ngôi để render có điều kiện */}
                    {!isAuthenticated && (
                        // --- KHI CHƯA ĐĂNG NHẬP ---
                        <>
                            <li className="nav-item">
                                <NavLink to={paths.REGISTER} className="nav-link" onClick={handleClose}>
                                    Đăng ký
                                </NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink to={paths.LOGIN} className="nav-link" onClick={handleClose}>
                                    Đăng nhập
                                </NavLink>
                            </li>
                        </>
                    )}
                </ul>

                {/* Search Box (Giữ nguyên) */}
                <div className="search-section">
                    <div className="search-box">
                        <input
                            type="text"
                            className="search-input"
                            placeholder="Tìm kiếm sản phẩm..."
                        />
                        <i className="bi bi-search search-icon"></i>
                    </div>
                </div>

                {/* === 6. CẬP NHẬT RIGHT ICONS === */}
                <div className="right-icons">
                    {/* Các icon này chỉ hiển thị khi đã đăng nhập */}
                    {isAuthenticated && (
                        <>
                            <Link to="/wishList" className="icon-btn" aria-label="Danh sách yêu thích">
                                <i className="bi bi-heart"></i>
                            </Link>

                            <Link to="/cart" className="icon-btn position-relative" aria-label="Giỏ hàng">
                                <i className="bi bi-cart3"></i>
                                <span className="cartItem-count">0</span> {/* Bạn sẽ cần logic để cập nhật số này */}
                            </Link>

                            <div className="user-menu-wrapper">
                                <button
                                    type="button"
                                    className="icon-btn user-menu-toggle"
                                    aria-label="Tài khoản"
                                    onClick={handleUserMenuToggle}
                                >
                                    <i className="bi bi-person-circle"></i>
                                </button>

                                {isUserMenuOpen && (
                                    <div className="user-menu-dropdown">
                                        <button
                                            type="button"
                                            className="user-menu-item"
                                            onClick={() => {
                                                navigate("/profile");
                                                handleUserMenuClose();
                                            }}
                                        >
                                            <i className="bi bi-person me-2"></i>
                                            <span>Hồ sơ của tôi</span>
                                        </button>

                                        <button
                                            type="button"
                                            className="user-menu-item"
                                            onClick={handleLogout}
                                        >
                                            <i className="bi bi-box-arrow-right me-2"></i>
                                            <span>Đăng xuất</span>
                                        </button>
                                    </div>
                                )}
                            </div>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;