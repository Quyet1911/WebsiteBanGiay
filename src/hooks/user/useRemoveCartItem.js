import { useState } from 'react';
import cartApi from '@apis/user/cartApi';
import { useAuth } from '@contexts/AuthContext';

export const useRemoveCartItem = (refetchCart) => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const { user } = useAuth();


    const removeItems = async (items) => {
        if (!user || !user.id) {
            alert("Vui lòng đăng nhập lại.");
            return false;
        }

        if (!items || items.length === 0) return false;

        setLoading(true);
        setError(null);

        try {
            // Cấu trúc payload khớp với Backend: DeleteCartItemsModel
            const payload = {
                customerId: user.id,
                Items: items.map(item => ({
                    // Sửa Number() thành String()
                    ProductId: String(item.productId),
                    Size: String(item.size).trim()
                }))
            };

            await cartApi.removeItems(payload);

            // Xóa thành công -> Gọi refetch để cập nhật lại danh sách giỏ hàng
            if (refetchCart) {
                await refetchCart();
            }

            return true;
        } catch (err) {
            console.error("Remove cart item error:", err);
            setError(err);
            alert("Có lỗi xảy ra khi xóa sản phẩm.");
            return false;
        } finally {
            setLoading(false);
        }
    };

    return { removeItems, loading, error };
};