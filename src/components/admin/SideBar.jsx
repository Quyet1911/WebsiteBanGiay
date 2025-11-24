import React from "react";
import { NavLink } from "react-router-dom";
import {
    FiGrid,
    FiBox,
    FiPieChart,
    FiTag,
    FiPhone,
    FiUsers,
    FiSettings,
    FiLogOut,
} from "react-icons/fi";

import { paths } from "@routes/paths";

import { useAuth } from "@contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const Sidebar = () => {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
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
                    navigate('/admin' + paths.ADMIN_LOGIN);
                } catch (error) {
                    console.error("Lỗi khi đăng xuất:", error);
                }
            }
        });
    };

    const navItem = (to, icon, label) => (
        <li>
            <NavLink
                to={to}
                className={({ isActive }) =>
                    `sidebar-link d-flex align-items-center gap-2 ${isActive ? "active" : ""}`
                }
            >
                {icon}
                <span>{label}</span>
            </NavLink>
        </li>
    );

    return (
        <aside className="sidebar">
            <div className="sidebar-top">
                <div className="logo">DashStack</div>
            </div>

            <nav className="sidebar-nav">
                <ul>
                    {navItem(`/admin${paths.ADMIN_DASHBOARD}`, <FiGrid />, "Dashboard")}
                    {navItem(`/admin${paths.ADMIN_PRODUCTS}`, <FiBox />, "Sản phẩm")}
                    {navItem(`/admin${paths.ADMIN_ANALYST}`, <FiPieChart />, "Thống kê")}
                    {navItem(`/admin${paths.ADMIN_VOUCHERS}`, <FiTag />, "Voucher")}
                    {navItem(`/admin${paths.ADMIN_ANALYST}`, <FiPhone />, "Liên hệ")}
                    {navItem(`/admin${paths.ADMIN_CUSTOMERS}`, <FiUsers />, "Người dùng")}
                </ul>
            </nav>

            <div className="sidebar-bottom">
                <ul>
                    <li>
                        <button href="#" className="sidebar-link d-flex align-items-center w-100 border-0 bg-white">
                            <FiSettings />
                            <span>Settings</span>
                        </button>
                    </li>
                    <li>
                        <button onClick={handleLogout} className="sidebar-link d-flex align-items-center w-100 border-0 bg-white">
                            <FiLogOut />
                            <span>Logout</span>
                        </button>
                    </li>
                </ul>
            </div>
        </aside>
    );
};

export default Sidebar;
