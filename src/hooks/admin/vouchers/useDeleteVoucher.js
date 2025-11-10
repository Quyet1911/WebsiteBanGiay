import { useDelete } from "@hooks/useDelete";

export const useDeleteVoucher = () => {
    const VOUCHER_API_ENDPOINT = import.meta.env.VITE_API_VOUCHER_ADMIN;

    const { deleteData, loading, error, response } = useDelete(VOUCHER_API_ENDPOINT);

    const deleteVoucher = async (id) => {
        return await deleteData(id);
    };

    return { deleteVoucher, loading, error, response };
};