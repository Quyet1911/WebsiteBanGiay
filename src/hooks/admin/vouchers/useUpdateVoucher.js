import { useUpdate } from "@hooks/useUpdate";

export const useUpdateVoucher = () => {
    const VOUCHER_API_ENDPOINT = import.meta.env.VITE_API_VOUCHER_ADMIN;

    const { updateData, loading, error, response } = useUpdate(VOUCHER_API_ENDPOINT);

    const updateVoucher = async (id, data) => {
        // updateData(id, payload, method)
        return await updateData(id, data, "PUT");
    };

    return { updateVoucher, loading, error, response };
};