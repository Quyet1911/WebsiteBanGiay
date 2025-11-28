import React, { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '@hooks/user/useCart';
import { useRemoveCartItem } from '@hooks/user/useRemoveCartItem';
import ProductCart from '@components/user/ProductCart/ProductCart';
import { paths } from '@routes/paths';
import { TbCurrencyDong } from '@icons/index';
import './Cart.css';
import Swal from 'sweetalert2';

import { useAuth } from '@contexts/AuthContext';
import cartApi from '@apis/user/cartApi';

const formatCurrency = (num) => {
    if (typeof num !== 'number') return '---';
    return num.toLocaleString('vi-VN');
};

function Cart() {
    const navigate = useNavigate();
    // 4. Lấy dữ liệu từ hook
    const { cart: initialCart, loading, error, refetch } = useCart();

    const { removeItems, loading: removing } = useRemoveCartItem(refetch);

    const { user } = useAuth();
    const customerId = user?.id ?? user?.customerId;

    // 5. Tạo state cục bộ để quản lý giỏ hàng 
    const [cartItems, setCartItems] = useState([]);
    const [selectedItems, setSelectedItems] = useState(new Set());

    // 6. Đồng bộ state cục bộ khi dữ liệu từ hook thay đổi
    useEffect(() => {
        if (Array.isArray(initialCart)) {
            setCartItems(initialCart);
        }
    }, [initialCart]);

    const getUniqueKey = (id, size) => `${id}-${size}`;

    // 7. Tính toán các giá trị tổng
    const [selectedCount, subtotal] = useMemo(() => {
        let count = 0;
        let total = 0;
        cartItems.forEach(item => {
            const uniqueKey = getUniqueKey(item.productId, item.size);
            if (selectedItems.has(uniqueKey)) {
                count++;
                total += (item.price * item.soLuong);
            }
        });
        return [count, total];
    }, [cartItems, selectedItems]);

    const totalItems = cartItems.length;
    const isAllSelected = totalItems > 0 && selectedCount === totalItems;

    // --- 8. Handlers cho các hành động ---

    const handleToggleSelect = (productId, size, isSelected) => {
        const uniqueKey = getUniqueKey(productId, size);
        setSelectedItems(prevSet => {
            const newSet = new Set(prevSet);
            if (isSelected) newSet.add(uniqueKey);
            else newSet.delete(uniqueKey);
            return newSet;
        });
    };

    const handleToggleSelectAll = () => {
        if (isAllSelected) {
            setSelectedItems(new Set());
        } else {
            const allKeys = new Set(cartItems.map(item => getUniqueKey(item.productId, item.size)));
            setSelectedItems(allKeys);
        }
    };

    const handleQuantityChange = async (productId, size, newQuantity) => {
        const isValidQuantity = newQuantity === "" || (Number(newQuantity) >= 1 && Number.isFinite(Number(newQuantity)));

        if (!isValidQuantity) return;

        // 1️⃣ Update UI trước
        setCartItems(prevItems =>
            prevItems.map(item =>
                item.productId === productId && item.size === size
                    ? { ...item, soLuong: newQuantity }
                    : item
            )
        );

        // Nếu user đang xóa hết input, chỉ update UI tạm, chưa gọi API
        if (newQuantity === "") return;

        // 2️⃣ Gọi API update "thật"
        try {
            if (!customerId) {
                console.warn("Không tìm thấy customerId, không thể cập nhật giỏ hàng.");
                return;
            }

            const payload = {
                customerId,
                productId,
                currentSize: size,
                targetSize: size,
                newQuantity: Number(newQuantity),
            };

            await cartApi.updateItem(payload);
            window.dispatchEvent(new Event('cart-updated'));
            // 3️refetch để đồng bộ với backend
            await refetch?.();

        } catch (err) {
            console.error("Lỗi khi cập nhật số lượng:", err);

            // Nếu lỗi, rollback về số lượng cũ 
            await refetch?.();

            Swal.fire('Lỗi!', 'Không thể cập nhật số lượng sản phẩm.', 'error');
        }
    };

    // Xóa 1 sản phẩm
    const handleRemove = async (productId, size) => {
        const result = await Swal.fire({
            title: 'Bạn có chắc chắn muốn xóa sản phẩm?',
            text: "Hành động này không thể hoàn tác!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Xóa',
            cancelButtonText: 'Hủy',
        });

        // 2. Nếu người dùng chọn OK
        if (result.isConfirmed) {
            try {
                // Gọi API xóa
                const success = await removeItems([{ productId, size }]);

                if (success) {
                    setCartItems(prev => prev.filter(item =>
                        !(item.productId === productId && item.size === size)
                    ));

                    handleToggleSelect(productId, size, false);

                    Swal.fire(
                        'Đã xóa!',
                        'Sản phẩm đã được xóa khỏi giỏ hàng.',
                        'success'
                    );
                    window.dispatchEvent(new Event('cart-updated'));
                }
            } catch (error) {
                console.error("Lỗi khi xóa:", error);
                Swal.fire('Lỗi!', 'Không thể xóa sản phẩm.', 'error');
            }
        }
    };


    // Xóa nhiều sản phẩm đã chọn
    const handleRemoveSelected = async () => {
        if (selectedCount === 0) return;

        // 1. Hiển thị hộp thoại
        const result = await Swal.fire({
            title: `Bạn có chắc muốn xóa ${selectedCount} sản phẩm đã chọn?`,
            text: "Hành động này không thể hoàn tác!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Xóa',
            cancelButtonText: 'Hủy',
        });

        // 2. Nếu người dùng chọn "Xóa"
        if (result.isConfirmed) {
            const itemsToDelete = cartItems
                .filter(item => selectedItems.has(getUniqueKey(item.productId, item.size)))
                .map(item => ({ productId: item.productId, size: item.size }));

            // Gọi hook xóa
            const success = await removeItems(itemsToDelete);

            if (success) {
                // Cập nhật UI
                setCartItems(prev => prev.filter(item =>
                    !selectedItems.has(getUniqueKey(item.productId, item.size))
                ));

                // Reset danh sách đã chọn
                setSelectedItems(new Set());

                // Thông báo thành công
                Swal.fire(
                    'Đã xóa!',
                    `Đã xóa thành công ${selectedCount} sản phẩm khỏi giỏ hàng.`,
                    'success'
                );
            }
        }
    };

    // 3. TẠO HÀM MỚI ĐỂ XỬ LÝ CHECKOUT
    const handleCheckout = () => {
        if (selectedCount === 0) return;

        // GetUniqueKey so sánh đúng với selectedItems
        const itemsToCheckout = cartItems.filter(item =>
            selectedItems.has(getUniqueKey(item.productId, item.size))
        );

        navigate(paths.CHECKOUT, {
            state: {
                items: itemsToCheckout,
                subtotal: subtotal
            }
        });
    };

    // --- 9. Render Logic ---

    const renderContent = () => {
        if (loading) {
            return <div className="text-center p-5">Đang tải giỏ hàng...</div>;
        }

        if (error) {
            return <div className="alert alert-danger">Lỗi: {error.message || "Không thể tải giỏ hàng."}</div>;
        }

        if (totalItems === 0) {
            return <div className="text-center p-5 text-muted">Giỏ hàng của bạn đang trống.</div>;
        }

        return cartItems.map(item => (
            <ProductCart
                key={getUniqueKey(item.productId, item.size)}
                item={item}
                isSelected={selectedItems.has(getUniqueKey(item.productId, item.size))}
                onQuantityChange={handleQuantityChange}
                onRemove={() => handleRemove(item.productId, item.size)}
                onToggleSelect={(checked) => handleToggleSelect(item.productId, item.size, checked)}
            />
        ));
    };

    return (
        <main className="flex-fill d-flex flex-column min-vh-100">
            <div className="container">
                {/* */}
                <nav aria-label="breadcrumb">
                    <ol className="breadcrumb">
                        <li className="breadcrumb-item"><Link to="/home">Trang chủ</Link></li>
                        <li className="breadcrumb-item active" aria-current="page">Giỏ hàng</li>
                    </ol>
                </nav>

                <div className="row">
                    <div className="col-lg">
                        {/* */}
                        <div className="cart-header row align-items-centerfw-bold rounded-4 mb-1">
                            <div className="col-4">Sản phẩm</div>
                            <div className="col-2 text-center">Giá</div>
                            <div className="col-1 text-center">Size</div>
                            <div className="col-2 text-center">Số lượng</div>
                            <div className="col-2 text-center">Số tiền</div>
                            <div className="col-1 text-center">Thao tác</div>
                        </div>

                        {/* */}
                        {renderContent()}

                        {/* */}
                        {totalItems > 0 && (
                            <div className="cart-actions ">
                                <div className="select-actions">
                                    <input
                                        type="checkbox"
                                        className="select-all-checkbox"
                                        id="selectAll"
                                        checked={isAllSelected}
                                        onChange={handleToggleSelectAll}
                                    />
                                    <label htmlFor="selectAll" className="m-0" style={{ cursor: 'pointer' }}>
                                        Chọn tất cả ({totalItems})
                                    </label>
                                    <button
                                        className="btn-back"
                                        style={{ border: 'none', background: 'none', color: '#dc3545' }}
                                        onClick={handleRemoveSelected}
                                        disabled={selectedCount === 0 || removing}
                                    >
                                        {removing ? 'Đang xóa...' : `Xóa (${selectedCount})`}
                                    </button>
                                </div>
                                <div>
                                    <span className="text-muted">Tổng cộng ({selectedCount} sản phẩm):</span>
                                    <span className="price-text ms-3" id="selectedTotal">
                                        {formatCurrency(subtotal)} <TbCurrencyDong />
                                    </span>
                                    <button
                                        className="btn-checkout"
                                        style={{
                                            width: "auto",
                                            marginTop: 0,
                                            marginLeft: "20px",
                                            padding: "10px 40px",
                                        }}
                                        disabled={selectedCount === 0}
                                        onClick={handleCheckout}
                                    >
                                        Mua hàng
                                    </button>
                                </div>
                            </div>
                        )}

                        <div className="mt-3">
                            <Link to="/home" className="btn-back">Quay lại</Link>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}

export default Cart;