import { useEffect, useState } from "react";
import userRefundReasonsApi from "@apis/user/buyHistory/userRefundReasonsApi";

export const useRefundReasons = (open) => {
    const [reasons, setReasons] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!open) return;

        let cancelled = false;

        const fetchReasons = async () => {
            setLoading(true);
            setError(null);

            try {
                const res = await userRefundReasonsApi.getReasons();
                let data = res?.data;

                // Nếu backend trả text/plain dạng '["a","b"]'
                if (typeof data === "string") {
                    try {
                        data = JSON.parse(data);
                    } catch {
                        data = [data];
                    }
                }

                if (!Array.isArray(data)) {
                    data = [];
                }

                if (!cancelled) {
                    setReasons(data);
                }
            } catch (err) {
                if (!cancelled) {
                    setError(err);
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        };

        fetchReasons();

        return () => {
            cancelled = true;
        };
    }, [open]);

    return { reasons, loading, error };
};
