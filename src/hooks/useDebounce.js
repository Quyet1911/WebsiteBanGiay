import { useState, useEffect } from 'react';

/**
 * Hook để trì hoãn (debounce) một giá trị.
 * @param {any} value Giá trị cần trì hoãn (ví dụ: searchTerm)
 * @param {number} delay Thời gian trì hoãn (ms), ví dụ: 500
 * @returns {any} Giá trị đã được trì hoãn
 */
export const useDebounce = (value, delay) => {
    // State để lưu trữ giá trị đã trì hoãn
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        // Thiết lập một bộ đếm thời gian
        const handler = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        // Hủy bộ đếm thời gian nếu value thay đổi (tránh gọi khi đang gõ)
        // Đây là phần quan trọng của debounce
        return () => {
            clearTimeout(handler);
        };
    }, [value, delay]); // Chỉ chạy lại nếu value hoặc delay thay đổi

    return debouncedValue;
};