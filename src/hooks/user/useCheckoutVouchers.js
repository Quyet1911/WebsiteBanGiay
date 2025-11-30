// src/hooks/user/useCheckoutVouchers.js
import { useEffect, useState } from 'react';
import voucherApi from '@apis/user/voucherApi';

export const useCheckoutVouchers = () => {
    const [vouchers, setVouchers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchVouchers = async () => {
            try {
                setLoading(true);
                setError(null);

                const res = await voucherApi.getUserVouchers();
                const raw = res?.data;
                let list = [];

                if (Array.isArray(raw)) list = raw;
                else if (Array.isArray(raw?.items)) list = raw.items;
                else if (Array.isArray(raw?.data)) list = raw.data;
                else if (Array.isArray(raw?.result)) list = raw.result;

                setVouchers(list);
                console.log('👉 Vouchers FE nhận được:', list);
            } catch (err) {
                console.error('Lỗi khi load voucher:', err);
                setError(err);
            } finally {
                setLoading(false);
            }
        };

        fetchVouchers();
    }, []);

    return { vouchers, loading, error };
};
