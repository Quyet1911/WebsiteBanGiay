import { useEffect, useState, useCallback } from "react";
import { useLoading } from "./useLoading";
import { useError } from "./useError";

export const useFetch = (fetcher, dependencies = []) => {
  const { loading, startLoading, stopLoading } = useLoading(false);
  const { error, showError, clearError } = useError();
  const [data, setData] = useState(null);

  const fetchData = useCallback(async () => {
    startLoading();
    clearError();

    try {
      const response = await fetcher(); // <-- gọi trực tiếp hàm API
      setData(response.data || response);
    } catch (err) {
      showError(err.response?.data?.message || err.message || "Lỗi tải dữ liệu");
    } finally {
      stopLoading();
    }
  }, [fetcher, startLoading, stopLoading, clearError, showError]);

  useEffect(() => {
    fetchData();
  }, dependencies);

  return { data, loading, error, refetch: fetchData };
};
