import React from 'react';
import { Link } from 'react-router-dom';
import WishItem from '@components/user/WishItem/WishItem';
import { useWishList } from '@hooks/user/useWishList';
import './WishList.css';
import { paths } from '@routes/paths'; // Import paths nếu cần dùng link quay về

function WishList() {
    // 1. SỬA LỖI: Lấy đúng tên biến 'wishListProducts' từ hook
    // Hook của bạn không trả về 'error', nên ta bỏ nó đi để tránh warning
    const { wishListProducts, loading, handleToggleWishList } = useWishList();

    // 2. Gán lại tên biến hoặc dùng trực tiếp. 
    // Ở đây mình gán sang 'wishList' để không phải sửa logic bên dưới quá nhiều.
    const wishList = wishListProducts || [];

    const wishListCount = wishList.length;

    const handleAddAllToCart = () => {
        alert('Tính năng "Thêm toàn bộ vào giỏ hàng" đang được phát triển.');
    };

    // 3. Render nội dung
    const renderContent = () => {
        if (loading) {
            return (
                <div className="wishlist-loading text-center p-5">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                    <div className="mt-2">Đang tải danh sách...</div>
                </div>
            );
        }

        // Logic check trống
        if (!wishList || wishList.length === 0) {
            return (
                <div className="wishlist-empty text-center p-5 text-muted d-flex flex-column">
                    <p>Danh sách yêu thích của bạn đang trống.</p>
                    <Link to="/home" className="btn btn-primary mt-3">
                        Tiếp tục mua sắm
                    </Link>
                </div>
            );
        }

        // Render danh sách
        return (
            <div className="row g-3 g-md-4">
                {wishList.map(product => (
                    // Lưu ý: Key nên dùng productId hoặc id duy nhất
                    <div className="col-6 col-md-4 col-lg-3" key={product.productId || product.id}>
                        <WishItem 
                            product={product} 
                            onRemove={() => handleToggleWishList(product.productId)}
                        />
                    </div>
                ))}
            </div>
        );
    };

    return (
        <main className="wishlist-page-container container my-4 min-vh-100">
            {/* === HEADER === */}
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

            {/* === CONTENT === */}
            {renderContent()}
        </main>
    );
};

export default WishList;