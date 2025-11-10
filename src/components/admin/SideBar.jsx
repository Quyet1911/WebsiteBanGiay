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

const Sidebar = () => {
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
                        <a href="#" className="sidebar-link d-flex align-items-center gap-2">
                            <FiSettings />
                            <span>Settings</span>
                        </a>
                    </li>
                    <li>
                        <a href="#" className="sidebar-link d-flex align-items-center gap-2">
                            <FiLogOut />
                            <span>Logout</span>
                        </a>
                    </li>
                </ul>
            </div>
        </aside>
    );
};

export default Sidebar;
