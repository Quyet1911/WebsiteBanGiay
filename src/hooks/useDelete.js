import { useState } from "react";
import axiosClient from "../apis/axiosClient";

export const useDelete = (endpoint) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [response, setResponse] = useState(null);

  const deleteData = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const res = await axiosClient.delete(`${endpoint}/${id}`);
      setResponse(res.data);
      return res.data;
    } catch (err) {
      setError(err.response?.data || err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { deleteData, loading, error, response };
};
