import React, { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css";
import logo from "../../../assets/logo.jpg";
import { useAuth } from "@contexts/AuthContext";
import { paths } from "@routes/paths";
import Swal from "sweetalert2";
import { useCart } from '@hooks/user/useCart';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

    const { cart, refetch } = useCart();

    useEffect(() => {
        // Hàm này sẽ chạy khi nhận được tín hiệu
        const handleCartUpdate = () => {
            console.log("Navbar nhận tín hiệu update, đang refetch...");
            refetch();
        };

        // Đăng ký lắng nghe sự kiện "cart-updated"
        window.addEventListener('cart-updated', handleCartUpdate);

        // Dọn dẹp khi component bị hủy
        return () => {
            window.removeEventListener('cart-updated', handleCartUpdate);
        };
    }, [refetch]);

    const totalItems = cart?.reduce((total, item) => total + (item.quantity || item.soLuong || 0), 0);

    // Lấy trạng thái xác thực và hàm logout
    const { isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();

    const handleToggle = () => setIsMenuOpen(!isMenuOpen);
    const handleClose = () => setIsMenuOpen(false);

    const handleUserMenuToggle = () => setIsUserMenuOpen((prev) => !prev);
    const handleUserMenuClose = () => setIsUserMenuOpen(false);

    // Tạo hàm xử lý đăng xuất
    const handleLogout = async () => {
        handleClose();
        handleUserMenuClose();

        Swal.fire({
            title: 'Bạn có chắc chắn muốn đăng xuất?',
            text: "Phiên làm việc hiện tại sẽ bị đóng!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Đăng xuất',
            cancelButtonText: 'Hủy',
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await logout();
                    navigate(paths.LOGIN);
                } catch (error) {
                    console.error("Lỗi khi đăng xuất:", error);
                }
            }
        });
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

                {/* Search Box */}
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
                            <Link to={paths.WISHLIST} className="icon-btn" aria-label="Danh sách yêu thích">
                                <i className="bi bi-heart"></i>
                            </Link>

                            <Link to={paths.CART} className="icon-btn position-relative" aria-label="Giỏ hàng">
                                <i className="bi bi-cart3"></i>
                                <span className="cartItem-count">{totalItems}</span>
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
                                                navigate(paths.PROFILE);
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