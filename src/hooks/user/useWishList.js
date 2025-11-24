// src/hooks/user/useWishList.js
import { useState, useEffect, useCallback } from 'react';
import wishListApi from '@apis/user/wishListApi';
import { useAuth } from '@contexts/AuthContext';
import Swal from 'sweetalert2';

export const useWishList = () => {
    const [wishListProducts, setWishListProducts] = useState([]); // Danh sách full object
    const [wishListIds, setWishListIds] = useState(new Set());    // Set ID để check nhanh
    const [loading, setLoading] = useState(false);

    const { user } = useAuth();

    // 1. Hàm lấy danh sách từ server
    const fetchWishList = useCallback(async () => {
        if (!user || !user.id) {
            setWishListProducts([]);
            setWishListIds(new Set());
            return;
        }

        setLoading(true);
        try {
            const response = await wishListApi.getWishList(user.id);
            const products = response.data || []; // Backend trả về List<ProductList>

            setWishListProducts(products);

            // Tạo Set ID để tra cứu nhanh (productId trong DB là string)
            const ids = new Set(products.map(p => String(p.productId)));
            setWishListIds(ids);

        } catch (error) {
            console.error("Lỗi tải Wishlist:", error);
        } finally {
            setLoading(false);
        }
    }, [user]);

    // Tự động fetch khi user thay đổi (đăng nhập/đăng xuất)
    useEffect(() => {
        fetchWishList();
    }, [fetchWishList]);

    // 2. Hàm xử lý Click Tim
    const handleToggleWishList = async (productId) => {
        if (!user || !user.id) {
            Swal.fire({
                icon: 'info',
                title: 'Yêu cầu đăng nhập',
                text: 'Bạn cần đăng nhập để sử dụng tính năng yêu thích!',
                confirmButtonText: 'Đã hiểu'
            });
            return;
        }

        const strProductId = String(productId);
        const isCurrentlyLiked = wishListIds.has(strProductId);

        try {
            // Gọi API
            await wishListApi.toggleWishList(user.id, strProductId);

            // Cập nhật State tạm thời (Optimistic UI) để giao diện mượt hơn
            if (isCurrentlyLiked) {
                // Đang thích -> Bỏ thích
                const newSet = new Set(wishListIds);
                newSet.delete(strProductId);
                setWishListIds(newSet);
                setWishListProducts(prev => prev.filter(p => p.productId !== strProductId));

                Swal.fire({
                    icon: 'success',
                    title: 'Đã xóa khỏi yêu thích',
                    toast: true,
                    position: 'top-end',
                    showConfirmButton: false,
                    timer: 1500
                });
            } else {
                // Chưa thích -> Thêm thích
                const newSet = new Set(wishListIds);
                newSet.add(strProductId);
                setWishListIds(newSet);

                // Lưu ý: Để có full object product thêm vào list, ta nên gọi lại fetchWishList
                // hoặc truyền full product vào hàm này. Ở đây ta chọn gọi lại fetch nhẹ nhàng.
                fetchWishList();

                Swal.fire({
                    icon: 'success',
                    title: 'Đã thêm vào yêu thích',
                    toast: true,
                    position: 'top-end',
                    showConfirmButton: false,
                    timer: 1500
                });
            }

        } catch (error) {
            console.error("Lỗi toggle wishlist:", error);
            Swal.fire('Lỗi', 'Không thể cập nhật danh sách yêu thích.', 'error');
            // Nếu lỗi, revert lại data gốc
            fetchWishList();
        }
    };

    // Helper check xem sản phẩm có trong list không
    const isInWishList = (productId) => {
        return wishListIds.has(String(productId));
    };

    return {
        wishListProducts,
        handleToggleWishList,
        isInWishList,
        loading,
        fetchWishList // Export để component khác có thể gọi làm mới
    };
};