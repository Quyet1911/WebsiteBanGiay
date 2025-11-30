import React, { useState, useEffect } from 'react';
import './Voucher.css';

import VoucherRow from '@components/admin/Vouchers/VoucherRow';

// Import các hooks
import { useVouchers } from '@hooks/admin/vouchers/useVouchers';
import { useCreateVoucher } from '@hooks/admin/vouchers/useCreateVoucher';
import { useUpdateVoucher } from '@hooks/admin/vouchers/useUpdateVoucher';
import { useDeleteVoucher } from '@hooks/admin/vouchers/useDeleteVoucher';

import Swal from 'sweetalert2';

// State ban đầu cho form
const INITIAL_STATE = {
    voucherId: "",
    typeVoucher: "percent",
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
    const vouchers = vouchersData?.items || [];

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
            startDate: formatDateForInput(voucher.startDate),
            endDate: formatDateForInput(voucher.endDate),
        });
    };

    // Khi nhấn nút "Xóa" trên 1 hàng
    const handleDelete = async (id) => {
        Swal.fire({
            title: `Bạn có chắc chắn muốn xóa voucher ${id}?`,
            text: "Hành động không thể hoàn tác!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Xóa',
            cancelButtonText: 'Hủy',
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await deleteVoucher(id);
                    Swal.fire({
                        icon: 'error',
                        title: 'Đã xóa voucher',
                        toast: true,
                        position: 'top-end',
                        showConfirmButton: false,
                        timer: 1500
                    });
                    refetch();
                } catch (error) {
                    console.error("Lỗi khi xóa:", error);
                }
            }
        });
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

        const payload = {
            ...currentVoucher,
            valueVoucher: Number(currentVoucher.valueVoucher),
            soLuong: Number(currentVoucher.soLuong),
            startDate: `${currentVoucher.startDate}T00:00:00`,
            endDate: `${currentVoucher.endDate}T23:59:59`,
        };

        try {
            if (isEditing) {
                await updateVoucher(payload.voucherId, payload);
                Swal.fire({
                    icon: 'success',
                    title: 'Cập nhật thành công',
                    toast: true,
                    position: 'top-end',
                    showConfirmButton: false,
                    timer: 1500
                });
            } else {
                await createVoucher(payload);
                Swal.fire({
                    icon: 'success',
                    title: 'Thêm mới thành công',
                    toast: true,
                    position: 'top-end',
                    showConfirmButton: false,
                    timer: 1500
                });
            }
            clearForm();
            refetch();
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
                                    <th>Giảm</th>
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
                                    <tr>
                                        <td colSpan="6" className="text-center text-danger p-3">
                                            Hệ thống đang bảo trì
                                        </td>
                                    </tr>
                                )}

                                {!loading && vouchers.length === 0 && (
                                    <tr><td colSpan="6" className="text-center p-3">Không tìm thấy voucher nào.</td></tr>
                                )}

                                {vouchers.map(v => {
                                    let statusText = "Vô hiệu hóa";
                                    if (v.isActive) {
                                        const now = new Date();
                                        const end = new Date(v.endDate);
                                        if (v.soLuong <= 0) {
                                            statusText = "Hết số lượng";
                                        } else if (end < now) {
                                            statusText = "Hết hạn";
                                        } else {
                                            statusText = "Còn hạn";
                                        }
                                    }

                                    return (
                                        <VoucherRow
                                            key={v.voucherId}
                                            id={v.voucherId}
                                            discount={v.valueVoucher}
                                            type={v.typeVoucher}
                                            startDate={v.startDate}
                                            endDate={v.endDate}
                                            status={statusText}
                                            quantity={v.soLuong}
                                            onEdit={() => handleEdit(v)}
                                            onDelete={() => handleDelete(v.voucherId)}
                                        />
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* === CỘT BÊN PHẢI === */}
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
                                disabled={isEditing}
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
                                <option value="amount">Giảm tiền cố định</option>
                            </select>
                        </div>

                        <div className="col-12">
                            <label className="form-label">{currentVoucher.typeVoucher === 'amount' ? "Giảm cố định" : "Giảm theo %"}</label>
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

export default Voucher;