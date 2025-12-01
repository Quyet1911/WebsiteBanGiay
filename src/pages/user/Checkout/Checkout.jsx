import React, { useState, useMemo } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import Toast from '@components/Toast';
import './Checkout.css';
import payMachineIcon from '@assets/paymachine.png';
import { TbCurrencyDong } from '@icons/index';
import { BASE_URL } from '@constants/apiEndpoints';
import { paths } from '@routes/paths';
import { toast } from 'react-toastify';
import { useCheckoutVouchers } from '@hooks/user/useCheckoutVouchers';
import { useProfileUser } from "@hooks/user/profile/useProfileUser";

import { useBuy } from '@hooks/user/useBuy';
import cartApi from '@apis/user/cartApi';
import Swal from 'sweetalert2';

const formatCurrency = (num) => {
    if (typeof num !== 'number') return '---';
    return num.toLocaleString('vi-VN');
};

const getImageUrl = (imgUrl) => {
    if (!imgUrl) return '';
    if (imgUrl.startsWith('http')) return imgUrl;
    if (imgUrl instanceof File || imgUrl instanceof Blob) {
        return URL.createObjectURL(imgUrl);
    }
    const cleanBase = BASE_URL.replace(/\/+$/, '');
    const cleanPath = imgUrl.replace(/^\/+/, '');
    return `${cleanBase}/${cleanPath}`;
};

const VIETQR_BANK_ID = '970418';
const VIETQR_ACCOUNT_NO = '2154737554';
const VIETQR_DESC_PREFIX = 'Thanh toan don hang';

function Checkout() {
    const location = useLocation();
    const navigate = useNavigate();

    // Lấy items từ giỏ hàng truyền sang
    const { items = [], subtotal: initialSubtotal = 0 } = location.state || {};

    const [isOrderSuccess, setIsOrderSuccess] = useState(false);
    const [toastRendered, setToastRendered] = useState(false);
    const [toastVisible, setToastVisible] = useState(false);

    const [paymentMethod, setPaymentMethod] = useState('cod');
    const [shippingFee, setShippingFee] = useState(15000);

    // Voucher state
    const [selectedVoucher, setSelectedVoucher] = useState(null);
    const [discount, setDiscount] = useState(0);
    const [isVoucherModalOpen, setIsVoucherModalOpen] = useState(false);

    const { vouchers, loading: loadingVouchers, error: vouchersError } = useCheckoutVouchers();
    const { profile, loading: loadingProfile } = useProfileUser();

    // Hook đặt hàng
    const { buyOrder, loading: loadingBuy } = useBuy();

    const shippingInfo = useMemo(() => {
        return {
            fullName: profile?.tenTaiKhoan || "",
            phone: profile?.soDienThoai || "",
            address: profile?.address || "",
            id: profile?.id
        };
    }, [profile]);

    const calcDiscountFromVoucher = (voucher) => {
        if (!voucher) return 0;
        const type = voucher.typeVoucher;
        const value = voucher.valueVoucher;
        const subtotal = initialSubtotal;

        if (type === "amount") {
            return Math.min(value, subtotal);
        }
        if (type === "percent") {
            let disc = Math.round(subtotal * (value / 100));
            if (disc > subtotal) disc = subtotal;
            return disc;
        }
        return 0;
    };

    const handleOpenVoucherModal = () => setIsVoucherModalOpen(true);
    const handleCloseVoucherModal = () => setIsVoucherModalOpen(false);

    const handleApplyVoucher = (voucher) => {
        const value = calcDiscountFromVoucher(voucher);
        setSelectedVoucher(voucher);
        setDiscount(value);
        setIsVoucherModalOpen(false);
    };

    const handleRemoveVoucher = () => {
        setSelectedVoucher(null);
        setDiscount(0);
    };

    const total = useMemo(() => {
        const d = discount || 0;
        return initialSubtotal + shippingFee - d;
    }, [initialSubtotal, shippingFee, discount]);

    // --- HÀM XỬ LÝ ĐẶT HÀNG CHÍNH ---
    // --- HÀM XỬ LÝ ĐẶT HÀNG CHÍNH ---
    const handlePlaceOrder = async (e) => {
        e.preventDefault();

        if (loadingProfile || loadingBuy) return;

        // 1. Validate thông tin
        if (!shippingInfo.phone || !shippingInfo.address) {
            toast.warn("Bạn chưa cập nhật số điện thoại và địa chỉ");
            navigate(paths.PROFILE, {
                state: {
                    from: "checkout",
                    checkoutState: { items, subtotal: initialSubtotal },
                },
            });
            return;
        }

        // 2. Chuẩn bị payload theo CheckoutRequestModel
        const checkoutPayload = {
            customerId: shippingInfo.id,
            cartItemIds: items.map((item) => item.stt),
            discountCode: selectedVoucher ? selectedVoucher.code : null,
        };

        console.log("Checkout payload:", checkoutPayload);

        // 3. Gọi API Đặt hàng
        const res = await buyOrder(checkoutPayload);

        if (res.success) {
            // 4. Xoá các sản phẩm đã mua khỏi giỏ hàng
            try {
                const removePayload = {
                    customerId: shippingInfo.id,
                    Items: items.map((item) => ({
                        ProductId: item.productId,
                        Size: item.size,
                    })),
                };

                await cartApi.removeItems(removePayload);
                console.log("Đã xóa sản phẩm khỏi giỏ hàng");
            } catch (error) {
                console.error(
                    "Lỗi khi xóa giỏ hàng (đơn hàng vẫn được tạo):",
                    error
                );
            }

            window.dispatchEvent(new Event("cart-updated"));

            // 5. Hiển thị thông báo và chuyển hướng
            setIsOrderSuccess(true);
            setToastRendered(true);

            setTimeout(() => setToastVisible(true), 50);
            setTimeout(() => setToastVisible(false), 2500);
            setTimeout(() => {
                setToastRendered(false);
                navigate(paths.CART);
            }, 3000);
        }
    };

    // --------------------------------

    if (items.length === 0 && !isOrderSuccess) {
        navigate(paths.CART);
        return null;
    }

    const qrImageUrl = `https://img.vietqr.io/image/${VIETQR_BANK_ID}-${VIETQR_ACCOUNT_NO}-compact.png?amount=${total}&addInfo=${encodeURIComponent(VIETQR_DESC_PREFIX)}&accountName=${encodeURIComponent('Ten Chu Tai Khoan')}`;


    return (
        <div className="container checkout-container my-4 min-vh-100">
            {/* Breadcrumb */}
            <nav aria-label="breadcrumb">
                <ol className="breadcrumb">
                    <li className="breadcrumb-item"><Link to="/home">Trang chủ</Link></li>
                    <li className="breadcrumb-item"><Link to="/cart">Giỏ hàng</Link></li>
                    <li className="breadcrumb-item active" aria-current="page">Checkout</li>
                </ol>
            </nav>

            {/* Header */}
            <div className="row checkout-header gx-0 rounded-4">
                <div className="col-md-5">Sản phẩm</div>
                <div className="col-md-2 text-center">Giá</div>
                <div className="col-md-2 text-center">Số lượng</div>
                <div className="col-md-3 text-end">Số tiền</div>
            </div>

            {/* Item List */}
            <div className="checkout-item-list rounded-4 mt-1">
                {items.map((item) => (
                    <div className="row checkout-item align-items-center" key={`${item.productId}-${item.size}`}>
                        <div className="col-md-5 d-flex align-items-center">
                            <img src={getImageUrl(item.anhSanPham)} alt={item.tenSanPham} className="checkout-item-image" />
                            <span className="ms-3">{item.tenSanPham} <br /><small className='text-muted'>Size: {item.size}</small></span>
                        </div>
                        <div className="col-md-2 text-center price-text">
                            {formatCurrency(item.price)} <TbCurrencyDong />
                        </div>
                        <div className="col-md-2 text-center price-text">
                            {item.soLuong}
                        </div>
                        <div className="col-md-3 text-end price-text">
                            {formatCurrency(item.price * item.soLuong)} <TbCurrencyDong />
                        </div>
                    </div>
                ))}
            </div>

            {/* Payment Details*/}
            <div className="row mt-4 gx-5">
                <div className="col-lg-7">
                    <div className="checkout-details-box">
                        <h4 className="mb-4">Chi tiết thanh toán</h4>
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
                    </div>

                    <div className="checkout-details-box">
                        <div className="mb-4">
                            <div className="mb-3">
                                <label className="form-label">Họ tên người nhận</label>
                                <input type="text" className="form-control" value={shippingInfo.fullName} disabled />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Số điện thoại</label>
                                <input type="text" className="form-control" value={shippingInfo.phone} disabled />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Địa chỉ giao hàng</label>
                                <textarea className="form-control" rows={2} value={shippingInfo.address} disabled />
                            </div>
                            <div className="text-muted" style={{ fontSize: "14px" }}>
                                Muốn thay đổi thông tin? Hãy chỉnh sửa tại trang{" "}
                                <Link to="/profile" className="text-primary">Hồ sơ cá nhân</Link>.
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-lg-5">
                    <div className="checkout-summary-box">
                        <div className="d-flex justify-content-between align-items-center">
                            <div>
                                <div className="summary-row">
                                    <span>Tổng tiền hàng</span>
                                    <span>{formatCurrency(initialSubtotal)} <TbCurrencyDong /></span>
                                </div>
                                {/* Voucher UI */}
                                <div className="summary-row">
                                    <span>Voucher</span>
                                    <span>
                                        {selectedVoucher ? (
                                            <div className="d-flex flex-column align-items-end">
                                                <div>
                                                    <span className="badge bg-success me-2">
                                                        {selectedVoucher.code || selectedVoucher.maVoucher || 'Voucher'}
                                                    </span>
                                                    <button type="button" className="btn btn-sm btn-link p-0" onClick={handleRemoveVoucher}>Xóa</button>
                                                </div>
                                                <small className="text-muted">Giảm: {formatCurrency(discount)}<TbCurrencyDong /></small>
                                            </div>
                                        ) : (
                                            <button type="button" className="btn btn-sm btn-outline-primary" onClick={handleOpenVoucherModal}>Chọn voucher</button>
                                        )}
                                    </span>
                                </div>
                                <div className="summary-row">
                                    <span>Phí vận chuyển</span>
                                    <span>{formatCurrency(shippingFee)} <TbCurrencyDong /></span>
                                </div>
                                <div className="summary-row">
                                    <span>Giảm giá</span>
                                    <span className="text-danger">-{formatCurrency(discount)} <TbCurrencyDong /></span>
                                </div>
                                <hr />
                                <div className="summary-row total">
                                    <span>Tổng thanh toán: </span>
                                    <span>{formatCurrency(total)} <TbCurrencyDong /></span>
                                </div>
                            </div>
                            {paymentMethod === 'qr' ? (
                                <div className="text-center">
                                    <img src={qrImageUrl} alt="Mã QR Thanh toán" className="pay-machine-icon" />
                                    <small className="text-muted d-block mt-1" style={{ fontSize: '12px' }}>Quét QR VietQR để thanh toán</small>
                                </div>
                            ) : (
                                <img src={payMachineIcon} alt="Payment" className="pay-machine-icon" />
                            )}
                        </div>

                        {/* Nút đặt hàng */}
                        {!isOrderSuccess && (
                            <button
                                className="btn btn-danger btn-place-order w-100 mt-4"
                                onClick={handlePlaceOrder}
                                disabled={loadingBuy}
                            >
                                {loadingBuy ? 'Đang xử lý...' : 'Đặt hàng'}
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Footer Buttons và Toast*/}
            <div className="mt-4">
                <button className="btn btn-outline-dark btn-return-cart" onClick={() => navigate(paths.CART)}>
                    Quay lại giỏ hàng
                </button>
            </div>
            {toastRendered && <Toast show={toastVisible} message="Đặt đơn hàng thành công!" />}

            {/* Voucher Modal */}
            {isVoucherModalOpen && (
                <div className="voucher-modal-backdrop">
                    <div className="voucher-modal">
                        <div className="voucher-modal-header">
                            <h5 className="mb-0">Chọn voucher</h5>
                        </div>
                        <div className="voucher-modal-body">
                            {loadingVouchers && <p className="text-center mb-0">Đang tải voucher...</p>}
                            {vouchersError && <p className="text-danger">Không thể tải danh sách voucher.</p>}
                            {!loadingVouchers && !vouchersError && vouchers.length === 0 && (
                                <p className="text-muted mb-0">Bạn không có voucher nào phù hợp.</p>
                            )}
                            {!loadingVouchers && !vouchersError && vouchers.length > 0 && vouchers.map((voucher) => (
                                <div key={voucher.voucherId} className="voucher-item">
                                    <div className="voucher-info">
                                        <div className="fw-bold">{voucher.voucherId}</div>
                                        <div className="small text-muted">{voucher.descriptionVoucher}</div>
                                        <div className="small text-muted mt-1">{voucher.minOrderValue ? `ĐH tối thiểu: ${formatCurrency(voucher.minOrderValue)}₫` : 'Không yêu cầu đơn tối thiểu'}</div>
                                    </div>
                                    <div>
                                        <button className="btn btn-sm btn-primary" onClick={() => handleApplyVoucher(voucher)}>Áp dụng</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="voucher-modal-footer">
                            <button type="button" className="btn btn-secondary" onClick={handleCloseVoucherModal}>Đóng</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Checkout;