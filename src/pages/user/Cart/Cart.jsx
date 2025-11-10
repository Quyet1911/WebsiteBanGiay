// src/pages/user/Cart/Cart.jsx
import React, { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '@hooks/user/useCart'; // 1. Import hook
import ProductCart from '@components/user/ProductCart/ProductCart'; // 2. Import component mới
import { paths } from '@routes/paths';
import './Cart.css'; // 3. Import CSS của trang

// Hàm format tiền tệ
const formatCurrency = (num) => {
    if (typeof num !== 'number') return '---';
    return '$' + num.toLocaleString('en-US');
};

function Cart() {
    const navigate = useNavigate();
    // 4. Lấy dữ liệu từ hook
    const { cart: initialCart, loading, error } = useCart();

    // 5. Tạo state cục bộ để quản lý giỏ hàng (cho phép xóa/cập nhật số lượng)
    // và state cho các mục đã chọn
    const [cartItems, setCartItems] = useState([]);
    const [selectedItems, setSelectedItems] = useState(new Set());

    // 6. Đồng bộ state cục bộ khi dữ liệu từ hook thay đổi
    useEffect(() => {
        // Giả định initialCart là một mảng các sản phẩm
        // Ví dụ: [{ productId: '1', name: '...', price: 100, quantity: 2, image: '...' }]
        if (Array.isArray(initialCart)) {
            setCartItems(initialCart);
        }
    }, [initialCart]);

    // 7. Tính toán các giá trị tổng (sử dụng useMemo để tối ưu)
    const [selectedCount, subtotal] = useMemo(() => {
        let count = 0;
        let total = 0;

        cartItems.forEach(item => {
            if (selectedItems.has(item.productId)) {
                count++;
                total += (item.price * item.soLuong);
            }
        });

        return [count, total];
    }, [cartItems, selectedItems]);

    const totalItems = cartItems.length;
    const isAllSelected = totalItems > 0 && selectedCount === totalItems;

    // --- 8. Handlers cho các hành động ---

    const handleToggleSelect = (productId, isSelected) => {
        setSelectedItems(prevSet => {
            const newSet = new Set(prevSet);
            if (isSelected) {
                newSet.add(productId);
            } else {
                newSet.delete(productId);
            }
            return newSet;
        });
    };

    const handleToggleSelectAll = () => {
        if (isAllSelected) {
            setSelectedItems(new Set());
        } else {
            const allIds = new Set(cartItems.map(item => item.productId));
            setSelectedItems(allIds);
        }
    };

    const handleQuantityChange = (productId, newQuantity) => {
        const isValidQuantity = newQuantity === "" || (Number(newQuantity) >= 1);

        if (!isValidQuantity) return;

        setCartItems(prevItems =>
            prevItems.map(item =>
                item.productId === productId ? { ...item, soLuong: newQuantity } : item
            )
        );

        // TODO: Gọi API để cập nhật số lượng trên server
        // (Hiện tại cartApi.js chưa có hàm này)
        // Ví dụ: cartApi.updateItemQuantity(productId, newQuantity);
        console.log(`(Giả lập) Cập nhật SL: ${productId}, SL mới: ${newQuantity}`);
    };

    const handleRemove = (productId) => {
        setCartItems(prevItems => prevItems.filter(item => item.productId !== productId));

        // Bỏ chọn item nếu nó đang được chọn
        handleToggleSelect(productId, false);

        // TODO: Gọi API để xóa item khỏi giỏ hàng
        // (Hiện tại cartApi.js chưa có hàm này)
        // Ví dụ: cartApi.removeItem(productId);
        console.log(`(Giả lập) Xóa item: ${productId}`);
    };

    const handleRemoveSelected = () => {
        if (selectedCount === 0) return;

        setCartItems(prevItems =>
            prevItems.filter(item => !selectedItems.has(item.productId))
        );
        setSelectedItems(new Set());

        // TODO: Gọi API để xóa các item đã chọn
        // Ví dụ: cartApi.removeItems(Array.from(selectedItems));
        console.log(`(Giả lập) Xóa ${selectedCount} items đã chọn`);
    };

    // 3. TẠO HÀM MỚI ĐỂ XỬ LÝ CHECKOUT
    const handleCheckout = () => {
        if (selectedCount === 0) return;

        // Lọc ra các sản phẩm đã được chọn
        const itemsToCheckout = cartItems.filter(item =>
            selectedItems.has(item.productId)
        );

        // Điều hướng đến trang checkout và truyền dữ liệu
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
                key={item.productId}
                item={item}
                isSelected={selectedItems.has(item.productId)}
                onQuantityChange={handleQuantityChange}
                onRemove={handleRemove}
                onToggleSelect={handleToggleSelect}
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
                            <div className="col-5">Sản phẩm</div>
                            <div className="col-2 text-center">Giá</div>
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
                                        disabled={selectedCount === 0}
                                    >
                                        Xóa ({selectedCount})
                                    </button>
                                </div>
                                <div>
                                    <span className="text-muted">Tổng cộng ({selectedCount} sản phẩm):</span>
                                    <span className="price-text ms-3" id="selectedTotal">
                                        {formatCurrency(subtotal)}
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