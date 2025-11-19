import React, { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import Toast from '@components/Toast';
import './Checkout.css';
import payMachineIcon from '@assets/paymachine.png';


const formatCurrency = (num) => {
    if (typeof num !== 'number') return '---';
    return '$' + num.toLocaleString('en-US');
};

// --- THÔNG TIN VIETQR (Bạn có thể thay đổi) ---
// Đây là thông tin giả định để tạo mã QR
const VIETQR_BANK_ID = '970418';
const VIETQR_ACCOUNT_NO = '2154737554'; // Số tài khoản của bạn (ví dụ)
const VIETQR_DESC_PREFIX = 'Thanh toan don hang'; // Nội dung chuyển khoản
// ---------------------------------------------

function Checkout() {
    const location = useLocation();
    const navigate = useNavigate();

    const { items = [], subtotal: initialSubtotal = 0 } = location.state || {};

    const [isOrderSuccess, setIsOrderSuccess] = useState(false);
    const [toastRendered, setToastRendered] = useState(false);
    const [toastVisible, setToastVisible] = useState(false);

    const [paymentMethod, setPaymentMethod] = useState('cod');
    const [shippingFee, setShippingFee] = useState(50);
    const [discount, setDiscount] = useState(100);

    const total = initialSubtotal + shippingFee - discount;

    const handlePlaceOrder = (e) => {
        e.preventDefault();

        console.log("Placing order with:", {
            items,
            paymentMethod,
            total,
        });

        setIsOrderSuccess(true);
        setToastRendered(true);

        setTimeout(() => setToastVisible(true), 50);
        setTimeout(() => setToastVisible(false), 2500);
        setTimeout(() => {
            setToastRendered(false);
            navigate(`/cart`);
        }, 3000);
    };

    if (items.length === 0 && !isOrderSuccess) {
        navigate('/cart');
        return null;
    }

    // --- TẠO DỮ LIỆU QR CHUẨN VIETQR ---
    const qrImageUrl = `https://img.vietqr.io/image/${VIETQR_BANK_ID}-${VIETQR_ACCOUNT_NO}-compact.png?amount=${total}&addInfo=${encodeURIComponent(VIETQR_DESC_PREFIX)}&accountName=${encodeURIComponent('Ten Chu Tai Khoan')}`;

    // ----------------------------


    return (
        <div className="container checkout-container my-4 min-vh-100">

            {/* 1. Breadcrumb */}
            <nav aria-label="breadcrumb">
                <ol className="breadcrumb">
                    <li className="breadcrumb-item"><Link to="/home">Trang chủ</Link></li>
                    <li className="breadcrumb-item"><Link to="/cart">Giỏ hàng</Link></li>
                    <li className="breadcrumb-item active" aria-current="page">Checkout</li>
                </ol>
            </nav>

            {/* 2. Bảng tóm tắt (Header) */}
            <div className="row checkout-header gx-0 rounded-4">
                <div className="col-md-5">Sản phẩm</div>
                <div className="col-md-2 text-center">Giá</div>
                <div className="col-md-2 text-center">Số lượng</div>
                <div className="col-md-3 text-end">Số tiền</div>
            </div>

            {/* 3. Danh sách item */}
            <div className="checkout-item-list rounded-4 mt-1">
                {items.map(item => (
                    <div className="row checkout-item align-items-center" key={item.productId}>
                        <div className="col-md-5 d-flex align-items-center">
                            <img src={item.anhSanPham} alt={item.tenSanPham} className="checkout-item-image" />
                            <span className="ms-3">{item.tenSanPham}</span>
                        </div>
                        <div className="col-md-2 text-center price-text">
                            {formatCurrency(item.price)}
                        </div>
                        <div className="col-md-2 text-center price-text">
                            {item.soLuong}
                        </div>
                        <div className="col-md-3 text-end price-text">
                            {formatCurrency(item.price * item.soLuong)}
                        </div>
                    </div>
                ))}
            </div>

            {/* 4. Form thanh toán và Tóm tắt */}
            <div className="row mt-4 gx-5">
                {/* Cột trái: Chi tiết thanh toán */}
                <div className="col-lg-7">
                    <div className="checkout-details-box">
                        <h4 className="mb-4">Chi tiết thanh toán</h4>

                        {/* Phương thức thanh toán */}
                        <div className="mb-3">
                            <label className="form-label">Phương thức thanh toán:</label>
                            <div className="payment-options">
                                <button
                                    className={`btn ${paymentMethod === 'qr' ? 'btn-danger' : 'btn-outline-secondary'}`}
                                    onClick={() => setPaymentMethod('qr')}
                                >
                                    Chuyển khoản qua QR
                                </button>
                                <button
                                    className={`btn ${paymentMethod === 'cod' ? 'btn-danger' : 'btn-outline-secondary'}`}
                                    onClick={() => setPaymentMethod('cod')}
                                >
                                    Thanh toán khi nhận hàng
                                </button>
                            </div>
                        </div>

                        {/* Vận chuyển */}
                        <div className="mb-3">
                            <label className="form-label">Phương thức vận chuyển:</label>
                            <div className="d-flex justify-content-between align-items-center">
                                <span>Giao hàng nhanh</span>
                                <a href="#" className="text-decoration-none">Thay đổi</a>
                            </div>
                        </div>

                        {/* Vouchers */}
                        <div className="mb-3">
                            <label className="form-label">Voucher của Shop:</label>
                            <a href="#" className="d-block text-decoration-none">Xem thêm Voucher</a>
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Voucher của tôi:</label>
                            <a href="#" className="d-block text-decoration-none text-danger">Chọn Voucher</a>
                        </div>
                    </div>
                </div>

                {/* Cột phải: Tổng tiền và Nút Đặt hàng */}
                <div className="col-lg-5">
                    <div className="checkout-summary-box">
                        <div className="d-flex justify-content-between align-items-center">
                            <div>
                                <div className="summary-row">
                                    <span>Tổng tiền hàng</span>
                                    <span>{formatCurrency(initialSubtotal)}</span>
                                </div>
                                <div className="summary-row">
                                    <span>Phí vận chuyển</span>
                                    <span>{formatCurrency(shippingFee)}</span>
                                </div>
                                <div className="summary-row">
                                    <span>Giảm giá</span>
                                    <span className="text-danger">-{formatCurrency(discount)}</span>
                                </div>
                                <hr />
                                <div className="summary-row total">
                                    <span>Tổng thanh toán</span>
                                    <span>{formatCurrency(total)}</span>
                                </div>
                            </div>

                            {/* === THAY ĐỔI: HIỂN THỊ CÓ ĐIỀU KIỆN === */}
                            {paymentMethod === 'qr' ? (
                                // Nếu là QR, hiển thị mã QR
                                <div className="text-center">
                                    <img
                                        src={qrImageUrl}
                                        alt="Mã QR Thanh toán"
                                        className="pay-machine-icon" // Dùng class cũ để giữ kích thước
                                    />
                                    <small className="text-muted d-block mt-1" style={{ fontSize: '12px' }}>
                                        Quét QR VietQR để thanh toán
                                    </small>
                                </div>
                            ) : (
                                // Nếu là COD, hiển thị icon máy POS
                                <img
                                    src={payMachineIcon}
                                    alt="Payment"
                                    className="pay-machine-icon"
                                />
                            )}
                            {/* === KẾT THÚC THAY ĐỔI === */}

                        </div>

                        {/* Nút đặt hàng */}
                        {!isOrderSuccess && (
                            <button
                                className="btn btn-danger btn-place-order w-100 mt-4"
                                onClick={handlePlaceOrder}
                            >
                                Đặt hàng
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* 5. Nút Quay lại */}
            <div className="mt-4">
                <button className="btn btn-outline-dark btn-return-cart" onClick={() => navigate('/cart')}>
                    Quay lại giỏ hàng
                </button>
            </div>

            {toastRendered && (
                <Toast
                    show={toastVisible}
                    message="Đặt đơn hàng thành công!"
                />
            )}
        </div>
    );
}

export default Checkout;