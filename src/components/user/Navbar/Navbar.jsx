import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";
import logo from "../../../assets/logo.jpg";

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleToggle = () => setIsMenuOpen(!isMenuOpen);
    const handleClose = () => setIsMenuOpen(false);

    return (
        <nav id="navbar" className="navbar navbar-expand-lg sticky-top bg-white shadow-sm">
            <div className="container">
                {/* Logo */}
                <Link to="/" className="logo d-flex align-items-center">
                    <img src={logo} alt="Logo" className="logo-img" />
                </Link>

                {/* Mobile Toggle */}
                <button className="mobile-toggle" onClick={handleToggle}>
                    <i className="bi bi-list"></i>
                </button>

                {/* Navigation Menu */}
                <ul className={`nav-menu ${isMenuOpen ? "active" : ""}`} id="navMenu">
                    <li className="nav-item">
                        <NavLink to="/" className="nav-link" onClick={handleClose}>
                            Trang chủ
                        </NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink to="/contact" className="nav-link" onClick={handleClose}>
                            Liên hệ
                        </NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink to="/about" className="nav-link" onClick={handleClose}>
                            Giới thiệu
                        </NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink to="/signup" className="nav-link" onClick={handleClose}>
                            Đăng ký
                        </NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink to="/login" className="nav-link" onClick={handleClose}>
                            Đăng nhập
                        </NavLink>
                    </li>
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

                {/* Right Icons */}
                <div className="right-icons">
                    <Link to="/wishList" className="icon-btn">
                        <i className="bi bi-heart"></i>
                    </Link>
                    <Link to="/cart" className="icon-btn position-relative">
                        <i className="bi bi-cart3"></i>
                        <span className="cartItem-count">0</span>
                    </Link>
                    <Link to="/account" className="icon-btn">
                        <i className="bi bi-person"></i>
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
