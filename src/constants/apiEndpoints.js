export const BASE_URL = import.meta.env.VITE_API_BASE_URL;

// Một đối tượng chứa tất cả các đường dẫn API (endpoint)
export const apiEndpoints = {
    // Statistics, Dashboard & Analyst
    TOTAL_USER: import.meta.env.VITE_API_TOTAL_USER, // 
    DASHBOARD: import.meta.env.VITE_API_DASHBOARD, // 
    QUANTITY_SOLD: import.meta.env.VITE_API_QUANTITY_SOLD, // 
    TOTAL_ORDERS: import.meta.env.VITE_API_TOTAL_ORDERS, // 
    ORDERS_BY_STATUS: import.meta.env.VITE_API_ORDERS_BY_STATUS, // 

    // Customers
    LIST_CUSTOMER: import.meta.env.VITE_API_CUSTOMER, // 

    // Products
    PRODUCT_INFO: import.meta.env.VITE_API_PRODUCT_INFO, // 
    CREATE_PRODUCT: import.meta.env.VITE_API_CREATE_PRODUCT, // 

    // Vouchers
    VOUCHER_ADMIN: import.meta.env.VITE_API_VOUCHER_ADMIN, // 
};