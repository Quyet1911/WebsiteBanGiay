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
                    {navItem("/admin/dashboard", <FiGrid />, "Dashboard")}
                    {navItem("/admin/products", <FiBox />, "Sản phẩm")}
                    {navItem("/admin/analyst", <FiPieChart />, "Thống kê")}
                    {navItem("/admin/vouchers", <FiTag />, "Voucher")}
                    {navItem("/admin/contacts", <FiPhone />, "Liên hệ")}
                    {navItem("/admin/users", <FiUsers />, "Người dùng")}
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
