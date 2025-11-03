import React from "react";
import { Link, useLocation } from "react-router-dom";
import PropTypes from "prop-types";

/**
 * Component Link dùng để thống nhất style và hành vi của tất cả các liên kết trong app.
 * - Tự động thêm class active nếu route hiện tại trùng với `to`.
 * - Hỗ trợ thêm className tùy chỉnh.
 * - Có thể mở trong tab mới nếu cần.
 */
function AppLink({ to, children, className = "", newTab = false }) {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      className={`text-decoration-none ${isActive ? "fw-bold text-primary" : ""} ${className}`}
      target={newTab ? "_blank" : "_self"}
      rel={newTab ? "noopener noreferrer" : undefined}
    >
      {children}
    </Link>
  );
}

AppLink.propTypes = {
  to: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  newTab: PropTypes.bool,
};

export default AppLink;
