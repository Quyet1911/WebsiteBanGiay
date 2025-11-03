import { useState } from "react";
import axiosClient from "../apis/axiosClient";

export const useUpdate = (endpoint) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [response, setResponse] = useState(null);

  const updateData = async (id, payload, method = "PUT") => {
    setLoading(true);
    setError(null);
    try {
      const url = `${endpoint}/${id}`;
      const res = 
        method === "PATCH"
          ? await axiosClient.patch(url, payload)
          : await axiosClient.put(url, payload);
      setResponse(res.data);
      return res.data;
    } catch (err) {
      setError(err.response?.data || err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { updateData, loading, error, response };
};
