import { useState } from "react";

export const useError = () => {
  const [error, setError] = useState("");

  const showError = (message) => setError(message);
  const clearError = () => setError("");

  return {
    error,
    setError,
    showError,
    clearError,
  };
};
