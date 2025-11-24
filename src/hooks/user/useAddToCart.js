import { useState } from 'react';
import cartApi from '@apis/user/cartApi';
import { useAuth } from '@contexts/AuthContext';
import { useCart } from '@hooks/user/useCart';
import { toast } from 'react-toastify';

export const useAddToCart = () => {
    const [loading, setLoading] = useState(false);
    const { user, isAuthenticated } = useAuth();
    const { refetch } = useCart();

    const addToCart = async (product, size = "40", quantity = 1) => {
        if (!isAuthenticated || !user) {
            alert("Vui lòng đăng nhập để mua hàng!");
            return false;
        }

        if (!size) {
            alert("Vui lòng chọn Size!");
            return false;
        }

        setLoading(true);
        try {
            // --- SỬA ĐỔI TẠI ĐÂY ---
            // Kiểm tra cả 2 trường hợp tên biến để tránh null/undefined
            const payload = {
                CustomerId: user.id, // Đảm bảo user.id đúng với claim token
                TenKhachHang: user.name || user.fullName || "Khách hàng",

                // Lấy productId hoặc id
                ProductId: String(product.productId || product.id),

                // Lấy productName hoặc name
                TenSanPham: product.productName || product.name,

                // Lấy image hoặc imageUrl
                AnhSanPham: product.image || product.imageUrl,

                Size: size,
                SoLuong: quantity,
                Price: product.price
            };
            // -----------------------

            const response = await cartApi.addToCart(payload);

            const data = response.data;

            if (data && data.success) {
                toast.success("Thêm vào giỏ hàng thành công!");
                refetch();
                return true;
            } else {
                toast.error(data?.message || "Không thể thêm vào giỏ hàng.");
                return false;
            }
        } catch (error) {
            console.error("Add to cart error:", error);
            toast.error("Có lỗi xảy ra khi thêm vào giỏ hàng.");
            return false;
        } finally {
            setLoading(false);
        }
    };

    return { addToCart, loading };
};