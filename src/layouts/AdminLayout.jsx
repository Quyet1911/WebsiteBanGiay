import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/admin/SideBar";
import Topbar from "../components/admin/TopBar";
import "./AdminLayout.css";

const AdminLayout = () => {
    return (
        <div className="admin-layout-root">
            <Sidebar />

            <div className="admin-main">
                <Topbar />
                <main className="admin-content">
                    {/* container for page content */}
                    <div className="container-fluid">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
