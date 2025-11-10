// src/hooks/useLoading.js
import { useState, useCallback } from "react"; // 1. Import useCallback

export const useLoading = (initialState = false) => {
  const [loading, setLoading] = useState(initialState);

  // 2. Bọc hàm trong useCallback
  const startLoading = useCallback(() => setLoading(true), []);
  
  // 3. Bọc hàm trong useCallback
  const stopLoading = useCallback(() => setLoading(false), []);
  
  // 4. Cập nhật withLoading (với dependencies)
  const withLoading = useCallback(async (asyncFunction) => {
    try {
      startLoading();
      return await asyncFunction();
    } catch (error) {
      console.error("Error in withLoading:", error);
      throw error;
    } finally {
      stopLoading();
    }
  }, [startLoading, stopLoading]); // Thêm dependencies

  return {
    loading,
    setLoading,
    startLoading,
    stopLoading,
    withLoading,
  };
};