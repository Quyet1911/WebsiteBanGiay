import React, { useState } from 'react';
import './Customer.css'; // File CSS vừa tạo

// Import component Row và Hook
import CustomerRow from '@components/admin/Customers/CustomerRow'; // (Sửa đường dẫn nếu cần)
import { useCustomers } from '@hooks/admin/customers/useCustomers'; // (Sửa đường dẫn nếu cần)

// State ban đầu cho form (dựa trên hình ảnh)
const INITIAL_STATE = {
    id: null,
    tenTaiKhoan: "",
    email: "",
    loaiTaiKhoan: "Admin", // Mặc định là Admin
};

function Customer() {
    // --- State cho Form ---
    const [currentCustomer, setCurrentCustomer] = useState(INITIAL_STATE);
    const [isEditing, setIsEditing] = useState(false);

    // --- State cho Bảng và Tìm kiếm ---
    const [searchTerm, setSearchTerm] = useState("");
    const [filterParams, setFilterParams] = useState({
        keyword: "",
        page: 1,
        pageSize: 10
    });

    // --- Hooks ---
    // Lấy dữ liệu
    const { customersData, loading, error, refetch } = useCustomers(filterParams);
    const customers = customersData?.items || []; // Mảng tài khoản

    // --- Handlers ---

    // Xử lý thay đổi input trên form
    const handleChange = (e) => {
        const { name, value } = e.target;
        setCurrentCustomer(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Khi nhấn nút "Sửa" trên 1 hàng
    const handleEdit = (customer) => {
        setIsEditing(true);
        // Tải dữ liệu của hàng đó vào form
        setCurrentCustomer(customer);
    };

    // Khi nhấn nút "Xóa" trên 1 hàng
    const handleDelete = async (id) => {
        if (window.confirm(`Bạn có chắc muốn xóa tài khoản ${id}?`)) {
            // --- Chức năng API không được hỗ trợ ---
            console.warn(`API (swagger.json) không cung cấp endpoint 'DELETE /api/Statistics/customer/${id}'`);
            alert("Chức năng Xóa chưa được API hỗ trợ.");
            // try {
            //     await deleteCustomer(id); // (Hàm này chưa tồn tại)
            //     alert("Xóa thành công!");
            //     refetch();
            // } catch (err) {
            //     alert("Lỗi khi xóa: " + (err.response?.data?.message || err.message));
            // }
        }
    };

    // Khi nhấn nút "Tìm kiếm"
    const handleSearch = () => {
        setFilterParams(prev => ({ ...prev, keyword: searchTerm, page: 1 }));
    };

    // Reset form
    const clearForm = () => {
        setIsEditing(false);
        setCurrentCustomer(INITIAL_STATE);
    };

    // Khi submit form (Thêm hoặc Sửa)
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (isEditing) {
                // --- Chức năng Sửa (API không hỗ trợ) ---
                console.warn(`API (swagger.json) không cung cấp endpoint 'PUT /api/Statistics/customer/${currentCustomer.id}'`);
                alert("Chức năng Sửa chưa được API hỗ trợ.");
                // await updateCustomer(currentCustomer.id, currentCustomer); // (Hàm này chưa tồn tại)
                // alert("Cập nhật thành công!");
            } else {
                // --- Chức năng Thêm (API không hỗ trợ) ---
                console.warn("API (swagger.json) không cung cấp endpoint 'POST /api/Statistics/customer'");
                alert("Chức năng Thêm mới chưa được API hỗ trợ.");
                // await createCustomer(currentCustomer); // (Hàm này chưa tồn tại)
                // alert("Thêm mới thành công!");
            }
            // Giả lập thành công:
            clearForm();
            // refetch(); // (Chỉ tải lại danh sách)
        } catch (err) {
            alert("Lỗi: " + (err.response?.data?.message || err.message));
        }
    };

    // --- Render ---
    return (
        <div className="p-1">
            <h1 className="h3 mb-3 fw-bold">Tài khoản</h1>

            <div className="customer-layout">
                {/* === CỘT BÊN TRÁI (BẢNG) === */}
                <div className="customer-table-container">
                    <div className="table-header">
                        <div className="search-bar input-group">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Nhập tên hoặc email..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                            />
                            <button className="btn btn-primary" type="button" onClick={handleSearch}>
                                Tìm kiếm
                            </button>
                        </div>
                    </div>

                    {/* Bảng Tài khoản */}
                    <div className="table-responsive">
                        <table className="customer-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Họ tên</th>
                                    <th>Email</th>
                                    <th>Vai trò</th>
                                    <th>Hành động</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading && (
                                    <tr><td colSpan="5" className="text-center p-3">Đang tải...</td></tr>
                                )}
                                {error && (
                                    <tr><td colSpan="5" className="text-center text-danger p-3">{error.message}</td></tr>
                                )}
                                {!loading && customers.length === 0 && (
                                    <tr><td colSpan="5" className="text-center p-3">Không tìm thấy tài khoản nào.</td></tr>
                                )}
                                {customers.map(c => (
                                    <CustomerRow
                                        key={c.id}
                                        id={c.id}
                                        name={c.tenTaiKhoan}
                                        email={c.email}
                                        role={c.loaiTaiKhoan}
                                        onEdit={() => handleEdit(c)}
                                        onDelete={() => handleDelete(c.id)}
                                    />
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {/* TODO: Thêm Phân trang (Pagination) ở đây nếu customersData.totalPages > 1 */}
                </div>

                {/* === CỘT BÊN PHẢI (FORM) === */}
                <div className="customer-form-container">
                    <h3>{isEditing ? "Sửa Tài Khoản" : "Thêm Tài Khoản"}</h3>
                    <form className="customer-form row g-3" onSubmit={handleSubmit}>

                        <div className="col-12">
                            <label className="form-label">Họ tên</label>
                            <input
                                type="text"
                                className="form-control"
                                name="tenTaiKhoan"
                                value={currentCustomer.tenTaiKhoan}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="col-12">
                            <label className="form-label">Email</label>
                            <input
                                type="email"
                                className="form-control"
                                name="email"
                                value={currentCustomer.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="col-12">
                            <label className="form-label">Vai trò</label>
                            <select
                                className="form-select"
                                name="loaiTaiKhoan"
                                value={currentCustomer.loaiTaiKhoan}
                                onChange={handleChange}
                            >
                                <option value="Admin">Admin</option>
                                <option value="Super admin">Super admin</option>
                                <option value="Customer">Customer</option>
                            </select>
                        </div>

                        {/* Thông báo: Không thể thêm/sửa mật khẩu ở đây */}
                        {isEditing ? (
                            <div className="col-12">
                                <small className="text-muted">Không thể thay đổi mật khẩu của người dùng từ giao diện này.</small>
                            </div>
                        ) : (
                            <div className="col-12">
                                <label className="form-label">Mật khẩu</label>
                                <input
                                    type="password"
                                    className="form-control"
                                    name="matKhau"
                                    placeholder="Mật khẩu tạm thời"
                                    onChange={handleChange}
                                    required={!isEditing} // Bắt buộc khi tạo mới
                                />
                            </div>
                        )}


                        <div className="col-12 mt-4">
                            <button type="submit" className="btn btn-primary btn-submit">
                                {isEditing ? 'Lưu thông tin' : 'Lưu thông tin'}
                            </button>
                            {isEditing && (
                                <button type="button" className="btn btn-secondary btn-clear" onClick={clearForm}>
                                    Hủy
                                </button>
                            )}
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Customer;