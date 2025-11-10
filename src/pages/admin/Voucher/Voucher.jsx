import React, { useState, useEffect } from 'react';
import './Voucher.css'; // File CSS vừa tạo

// Import component Row
import VoucherRow from '@components/admin/Vouchers/VoucherRow'; // (Sửa đường dẫn nếu cần)

// Import các hooks
import { useVouchers } from '@hooks/admin/vouchers/useVouchers';
import { useCreateVoucher } from '@hooks/admin/vouchers/useCreateVoucher';
import { useUpdateVoucher } from '@hooks/admin/vouchers/useUpdateVoucher';
import { useDeleteVoucher } from '@hooks/admin/vouchers/useDeleteVoucher';

// State ban đầu cho form
const INITIAL_STATE = {
    voucherId: "",
    typeVoucher: "percent", // Mặc định
    valueVoucher: "",
    descriptionVoucher: "",
    soLuong: "",
    startDate: "",
    endDate: "",
    isActive: true
};

function Voucher() {
    // --- State cho Form ---
    const [currentVoucher, setCurrentVoucher] = useState(INITIAL_STATE);
    const [isEditing, setIsEditing] = useState(false);

    // --- State cho Bảng và Tìm kiếm ---
    const [searchTerm, setSearchTerm] = useState("");
    const [filterParams, setFilterParams] = useState({
        Search: "",
        Page: 1,
        PageSize: 10
    });

    // --- Hooks ---
    // Lấy dữ liệu
    const { vouchersData, loading, error, refetch } = useVouchers(filterParams);
    const vouchers = vouchersData?.items || []; // Mảng voucher

    // Các hành động
    const { createVoucher, loading: creating } = useCreateVoucher();
    const { updateVoucher, loading: updating } = useUpdateVoucher();
    const { deleteVoucher, loading: deleting } = useDeleteVoucher();

    // --- Handlers ---

    // Xử lý thay đổi input trên form
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setCurrentVoucher(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    // Format lại ngày tháng từ (YYYY-MM-DDTHH:mm) sang (YYYY-MM-DD)
    const formatDateForInput = (dateString) => {
        if (!dateString) return "";
        try {
            return dateString.split('T')[0];
        } catch {
            return "";
        }
    };

    // Khi nhấn nút "Sửa" trên 1 hàng
    const handleEdit = (voucher) => {
        setIsEditing(true);
        setCurrentVoucher({
            ...voucher,
            // Format lại ngày tháng cho input type="date"
            startDate: formatDateForInput(voucher.startDate),
            endDate: formatDateForInput(voucher.endDate),
        });
    };

    // Khi nhấn nút "Xóa" trên 1 hàng
    const handleDelete = async (id) => {
        if (window.confirm(`Bạn có chắc muốn xóa voucher ${id}?`)) {
            try {
                await deleteVoucher(id);
                alert("Xóa thành công!");
                refetch(); // Tải lại danh sách
            } catch (err) {
                alert("Lỗi khi xóa: " + (err.response?.data?.message || err.message));
            }
        }
    };

    // Khi nhấn nút "Tìm kiếm"
    const handleSearch = () => {
        setFilterParams(prev => ({ ...prev, Search: searchTerm, Page: 1 }));
    };

    // Reset form
    const clearForm = () => {
        setIsEditing(false);
        setCurrentVoucher(INITIAL_STATE);
    };

    // Khi submit form (Thêm hoặc Sửa)
    const handleSubmit = async (e) => {
        e.preventDefault();

        // Gắn T00:00:00 và T23:59:59 vào ngày
        const payload = {
            ...currentVoucher,
            valueVoucher: Number(currentVoucher.valueVoucher),
            soLuong: Number(currentVoucher.soLuong),
            startDate: `${currentVoucher.startDate}T00:00:00`,
            endDate: `${currentVoucher.endDate}T23:59:59`,
        };

        try {
            if (isEditing) {
                // Sửa
                await updateVoucher(payload.voucherId, payload);
                alert("Cập nhật thành công!");
            } else {
                // Thêm
                await createVoucher(payload);
                alert("Thêm mới thành công!");
            }
            clearForm();
            refetch(); // Tải lại danh sách
        } catch (err) {
            alert("Lỗi: " + (err.response?.data?.message || err.message));
        }
    };

    // --- Render ---
    return (
        <div className="p-1">
            <h1 className="h3 mb-3 fw-bold">Quản lý Voucher</h1>

            <div className="voucher-layout">
                {/* === CỘT BÊN TRÁI (BẢNG) === */}
                <div className="voucher-table-container">
                    <div className="table-header">
                        <div className="search-bar input-group">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Nhập mã Voucher..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                            />
                            <button className="btn btn-primary" type="button" onClick={handleSearch}>
                                Tìm kiếm
                            </button>
                        </div>
                    </div>

                    {/* Bảng Voucher */}
                    <div className="table-responsive">
                        <table className="voucher-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Giảm (%)</th>
                                    <th>Thời gian</th>
                                    <th>Trạng thái</th>
                                    <th>Số lượng</th>
                                    <th>Hành động</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading && (
                                    <tr><td colSpan="6" className="text-center p-3">Đang tải...</td></tr>
                                )}
                                {error && (
                                    <tr><td colSpan="6" className="text-center text-danger p-3">{error.message}</td></tr>
                                )}
                                {!loading && vouchers.length === 0 && (
                                    <tr><td colSpan="6" className="text-center p-3">Không tìm thấy voucher nào.</td></tr>
                                )}
                                {vouchers.map(v => (
                                    <VoucherRow
                                        key={v.voucherId}
                                        id={v.voucherId}
                                        discount={v.valueVoucher}
                                        startDate={v.startDate}
                                        endDate={v.endDate}
                                        status={v.isActive ? "Còn hạn" : "Hết hạn"}
                                        quantity={v.soLuong}
                                        onEdit={() => handleEdit(v)}
                                        onDelete={() => handleDelete(v.voucherId)}
                                    />
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {/* TODO: Thêm Phân trang (Pagination) ở đây */}
                </div>

                {/* === CỘT BÊN PHẢI (FORM) === */}
                <div className="voucher-form-container">
                    <h3>{isEditing ? "Sửa Voucher" : "Thêm Voucher"}</h3>
                    <form className="voucher-form row g-3" onSubmit={handleSubmit}>

                        <div className="col-12">
                            <label className="form-label">Mã voucher</label>
                            <input
                                type="text"
                                className="form-control"
                                name="voucherId"
                                value={currentVoucher.voucherId}
                                onChange={handleChange}
                                required
                                disabled={isEditing} // Không cho sửa ID khi đang edit
                            />
                        </div>

                        <div className="col-12">
                            <label className="form-label">Loại voucher</label>
                            <select
                                className="form-select"
                                name="typeVoucher"
                                value={currentVoucher.typeVoucher}
                                onChange={handleChange}
                            >
                                <option value="percent">Giảm theo %</option>
                                <option value="fixed">Giảm tiền cố định</option>
                            </select>
                        </div>

                        <div className="col-12">
                            <label className="form-label">Giảm (%)</label>
                            <input
                                type="number"
                                className="form-control"
                                name="valueVoucher"
                                value={currentVoucher.valueVoucher}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="col-12">
                            <label className="form-label">Ngày bắt đầu</label>
                            <input
                                type="date"
                                className="form-control"
                                name="startDate"
                                value={currentVoucher.startDate}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="col-12">
                            <label className="form-label">Ngày kết thúc</label>
                            <input
                                type="date"
                                className="form-control"
                                name="endDate"
                                value={currentVoucher.endDate}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="col-12">
                            <label className="form-label">Số lượng mã</label>
                            <input
                                type="number"
                                className="form-control"
                                name="soLuong"
                                value={currentVoucher.soLuong}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="col-12">
                            <label className="form-label">Mô tả</label>
                            <textarea
                                className="form-control"
                                name="descriptionVoucher"
                                rows="3"
                                value={currentVoucher.descriptionVoucher}
                                onChange={handleChange}
                            ></textarea>
                        </div>

                        <div className="col-12 mt-4">
                            <button type="submit" className="btn btn-primary btn-submit" disabled={creating || updating}>
                                {isEditing ? (updating ? 'Đang lưu...' : 'Lưu thông tin') : (creating ? 'Đang thêm...' : 'Lưu thông tin')}
                            </button>
                            {isEditing && (
                                <button type="button" className="btn btn-secondary btn-clear" onClick={clearForm}>
                                    Hủy (Thêm mới)
                                </button>
                            )}
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Voucher;