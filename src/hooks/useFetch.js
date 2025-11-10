import { useEffect, useState, useCallback } from "react";
import { useLoading } from "@hooks/useLoading";
import { useError } from "@hooks/useError";

export const useFetch = (fetcher, dependencies = []) => {
  const { loading, startLoading, stopLoading } = useLoading(false);
  const { error, showError, clearError } = useError();
  const [data, setData] = useState(null);

  const fetchData = useCallback(async () => {
    startLoading();
    clearError();

    try {
      const response = await fetcher();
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
