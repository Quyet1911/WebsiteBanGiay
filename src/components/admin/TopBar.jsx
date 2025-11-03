import React from "react";

const Topbar = ({ name = "AdminName", role = "Admin", avatar = "https://i.imgur.com/8keuGz5.png" }) => {
    return (
        <header className="topbar">
            <div className="topbar-left" />
            <div className="topbar-right d-flex align-items-center gap-3">
                <div className="profile d-flex align-items-center gap-2">
                    <img className="profile-avatar" src={avatar} alt="avatar" />
                    <div className="profile-info">
                        <div className="profile-name">{name}</div>
                        <div className="profile-role">{role}</div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Topbar;
