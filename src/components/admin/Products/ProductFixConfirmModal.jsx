import React from 'react';

function ProductFixConfirmModal({ show, onClose, onConfirm, isSaving, productName }) {
    if (!show) return null;

    return (
        <div
            className="fade show d-flex justify-content-center align-items-center"
            style={{ backgroundColor: 'rgba(0,0,0,0.5)', position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 1050 }}
            onClick={onClose}
        >
            <div
                className="modal-dialog modal-sm"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="bg-light modal-content p-4 rounded-4 shadow-lg text-center">
                    <h5 className="modal-title fw-bold mb-3">Xác nhận cập nhật sản phẩm</h5>
                    <p className="mb-4 text-muted">Bạn có muốn lưu các thay đổi này và cập nhật thông tin cho sản phẩm **{productName}** không?</p>
                    <div className="d-flex justify-content-center gap-3">
                        <button
                            type="button"
                            className="btn btn-sm fw-bold rounded-4 px-4"
                            style={{ backgroundColor: '#FFC632', color: '#212529', border: 'none' }}
                            onClick={onConfirm}
                            disabled={isSaving}
                        >
                            {isSaving ? 'Đang Sửa...' : 'Sửa ngay'}
                        </button>
                        <button
                            type="button"
                            className="btn btn-sm btn-secondary fw-bold rounded-4 px-4"
                            style={{ backgroundColor: '#dc3545', color: 'white', border: 'none' }}
                            onClick={onClose}
                        >
                            Hủy bỏ
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProductFixConfirmModal;