import { useCreate } from "@hooks/useCreate";
import voucherApi from "@apis/admin/vouchers/voucherApi";

export const useCreateVoucher = () => {
    // Lấy endpoint từ file .env (giống voucherApi)
    const VOUCHER_API_ENDPOINT = import.meta.env.VITE_API_VOUCHER_ADMIN;

    // Hook useCreate cần endpoint, nhưng voucherApi.js đã xử lý
    // Thay vào đó, chúng ta sẽ gọi trực tiếp hàm

    const { createData, loading, error, response } = useCreate(
        `${VOUCHER_API_ENDPOINT}/admin/createVoucher`
    );

    // Tạo một hàm wrapper để sử dụng voucherApi
    const createVoucher = async (data) => {
        // Gọi hàm create của voucherApi
        // (Hoặc nếu useCreate của bạn đủ linh hoạt, bạn có thể truyền thẳng voucherApi.createVoucher)

        // Giả sử useCreate chỉ cần endpoint, chúng ta dùng hook gốc
        // Nếu bạn muốn dùng hàm API, bạn cần sửa lại useCreate

        // Cách đơn giản nhất là dùng lại hook useCreate gốc
        return await createData(data);
    };

    return { createVoucher, loading, error, response };
};