import { useState } from "react";
import orderCompleteApi from "@apis/user/buyHistory/orderCompleteApi";

export const useCompleteOrder = (onSuccess) => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const completeOrder = async (orderId) => {
        setLoading(true);
        setError(null);

        try {
            const res = await orderCompleteApi.completeOrder(orderId);
            const data = res?.data;
            if (onSuccess) {
                onSuccess(data);
            }
            return data;
        } catch (err) {
            setError(err);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return { completeOrder, loading, error };
};
