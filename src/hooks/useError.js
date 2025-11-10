// src/hooks/useError.js
import { useState, useCallback } from "react"; // 1. Import useCallback

export const useError = () => {
  const [error, setError] = useState("");

  // 2. Bọc hàm trong useCallback
  const showError = useCallback((message) => setError(message), []);
  
  // 3. Bọc hàm trong useCallback
  const clearError = useCallback(() => setError(""), []);

  return {
    error,
    setError,
    showError,
    clearError,
  };
};