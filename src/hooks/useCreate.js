import { useState } from "react";
import axiosClient from "../apis/axiosClient"; // Import axios đã cấu hình sẵn

export const useCreate = (endpoint) => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [response, setResponse] = useState(null);

    const createData = async (payload) => {
        setLoading(true);
        setError(null);
        try {
            const res = await axiosClient.post(endpoint, payload);
            setResponse(res.data);
            return res.data;
        } catch (err) {
            setError(err.response?.data || err.message);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return { createData, loading, error, response };
};
