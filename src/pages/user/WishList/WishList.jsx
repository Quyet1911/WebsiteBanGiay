import React from 'react';
import { Link } from 'react-router-dom';
import WishItem from '@components/user/WishItem/WishItem'; // Import component WishItem
import { useWishList } from '@hooks/user/useWishList'; // Import hook đã cập nhật
import './WishList.css'; // CSS tùy chỉnh cho trang

function WishList() {
    // 1. Gọi hook - Giờ đây nó sẽ tự động gọi API khi có user
    const { wishList, loading, error } = useWishList();

    // 2. Dùng wishList.length thay vì MOCK_DATA
    const wishListCount = wishList ? wishList.length : 0;

    const handleAddAllToCart = () => {
        alert('Tính năng "Thêm toàn bộ vào giỏ hàng" đang được phát triển.');
        // TODO: Thêm logic gọi API để chuyển tất cả item vào giỏ hàng
    };

    // 3. Hàm render nội dung dựa trên trạng thái từ hook
    const renderContent = () => {
        if (loading) {
            return <div className="wishlist-loading text-center p-5">Đang tải...</div>;
        }

        if (error) {
            return <div className="alert alert-danger">Lỗi: {error.message || "Không thể tải danh sách yêu thích."}</div>;
        }

        if (!wishList || wishList.length === 0) {
            return (
                <div className="wishlist-empty text-center p-5 text-muted">
                    Danh sách của bạn đang trống.
                </div>
            );
        }

        // 4. Render mảng 'wishList' từ hook
        return (
            <div className="row g-3 g-md-4">
                {wishList.map(product => (
                    <div className="col-6 col-md-4 col-lg-3" key={product.productId || product.id}>
                        <WishItem product={product} />
                    </div>
                ))}
            </div>
        );
    };

    return (
        <main className="wishlist-page-container container my-4 min-vh-100">

            {/* === PHẦN YÊU THÍCH === */}
            <div className="wishlist-header d-flex justify-content-between align-items-center mb-4">
                <h2 className="wishlist-title m-0">Yêu Thích ({wishListCount})</h2>
                {wishListCount > 0 && (
                    <button
                        className="btn btn-outline-dark wishlist-action-btn"
                        onClick={handleAddAllToCart}
                    >
                        Thêm toàn bộ
                    </button>
                )}
            </div>

            {/* Lưới sản phẩm yêu thích (được render bởi hàm) */}
            {renderContent()}
        </main>
    );
}

export default WishList;