import './Cart.css';
function Cart() {
    return (
        // < !--Main Content-- >
        <main className="flex-fill d-flex flex-column min-vh-100">
            <div className="container">
                {/* <!-- Breadcrumb --> */}
                <nav aria-label="breadcrumb">
                    <ol className="breadcrumb">
                        <li className="breadcrumb-item"><a href="#">Trang chủ</a></li>
                        <li className="breadcrumb-item active" aria-current="page">Giỏ hàng</li>
                    </ol>
                </nav>

                <div className="row">
                    {/* <!-- Cart Items --> */}
                    <div className="col-lg">
                        {/* <!-- Cart Header --> */}
                        <div className="cart-header row align-items-center">
                            <div className="col-5">Sản phẩm</div>
                            <div className="col-2 text-center">Giá</div>
                            <div className="col-2 text-center">Số lượng</div>
                            <div className="col-2 text-center">Số tiền</div>
                            <div className="col-1 text-center">Thao tác</div>
                        </div>

                        {/* <!-- Product 1 --> */}
                        <div className="cart-item row align-items-center" data-price="650" data-id="1">
                            <div className="col-5">
                                <div className="product-info">
                                    <input type="checkbox" className="product-checkbox" />
                                    <img src="https://via.placeholder.com/70x70/8B4513/FFFFFF?text=LCD" alt="LCD Monitor"
                                        className="product-image" />
                                    <span className="product-name">LCD Monitor</span>
                                </div>
                            </div>
                            <div className="col-2 text-center price-text">$650</div>
                            <div className="col-2 text-center">
                                <div className="quantity-selector">
                                    <button className="quantity-btn" onClick={() => changeQuantity(1, -1)}>
                                        <i className="fas fa-chevron-down"></i>
                                    </button>
                                    <span className="quantity-value">01</span>
                                    <button className="quantity-btn" onClick={() => changeQuantity(1, 1)}>
                                        <i className="fas fa-chevron-up"></i>
                                    </button>
                                </div>
                            </div>
                            <div className="col-2 text-center price-text item-total">$650</div>
                            <div className="col-1 text-center">
                                <button className="action-btn" onClick={() => removeItem(1)}>
                                    <span>Xóa</span>
                                </button>
                            </div>
                        </div>

                        {/* <!-- Product 2 --> */}
                        <div className="cart-item row align-items-center" data-price="550" data-id="2">
                            <div className="col-5">
                                <div className="product-info">
                                    <input type="checkbox" className="product-checkbox" />
                                    <img src="https://via.placeholder.com/70x70/4169E1/FFFFFF?text=Game" alt="H1 Gamepad"
                                        className="product-image" />
                                    <span className="product-name">H1 Gamepad</span>
                                </div>
                            </div>
                            <div className="col-2 text-center price-text">$550</div>
                            <div className="col-2 text-center">
                                <div className="quantity-selector">
                                    <button className="quantity-btn" onClick={() => changeQuantity(2, -1)}>
                                        <i className="fas fa-chevron-down"></i>
                                    </button>
                                    <span className="quantity-value">02</span>
                                    <button className="quantity-btn" onClick={() => changeQuantity(2, 1)}>
                                        <i className="fas fa-chevron-up"></i>
                                    </button>
                                </div>
                            </div>
                            <div className="col-2 text-center price-text item-total">$1100</div>
                            <div className="col-1 text-center">
                                <button className="action-btn" onClick={() => removeItem(2)}>
                                    <span>Xóa</span>
                                </button>
                            </div>
                        </div>

                        {/* <!-- Cart Actions --> */}
                        <div className="cart-actions">
                            <div className="select-actions">
                                <input type="checkbox" className="select-all-checkbox" id="selectAll" />
                                <label htmlFor="selectAll" className="m-0 cursor-pointer">Chọn tất cả (2)</label>
                                <button className="btn-back"
                                    style={{ border: 'none', background: 'none', color: '#dc3545' }}>Xóa</button>
                            </div>
                            <div>
                                <span className="text-muted">Tổng cộng (1 sản phẩm)</span>
                                <span className="price-text ms-3" id="selectedTotal">$650</span>
                                <button className="btn-checkout"
                                    style={{
                                        width: "auto",
                                        marginTop: 0,
                                        marginLeft: "20px",
                                        padding: "10px 40px",
                                    }}
                                >
                                    Mua hàng
                                </button>
                            </div>
                        </div>

                        <div className="mt-3">
                            <button className="btn-back">Quay lại</button>
                        </div>
                    </div>

                </div>
            </div>
        </main>
    );
}

export default Cart;