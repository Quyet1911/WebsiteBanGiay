export const paths = {
    // User Paths
    HOMEPAGE: "/home",
    CART: "/cart",
    LOGIN: "/login",
    REGISTER: "/register",
    FORGOT_PASSWORD: "/forgot-password",
    RESET_PASSWORD: "/forgot-password/reset-password",
    OTP_CODE: "/forgot-password/otpcode",
    WISHLIST: "/wishList",
    CHECKOUT: "/checkout",
    PROFILE: "/profile",
    CHANGE_PASSWORD: "/change-password",
    PRODUCT_USER: "/products/:id",
    PRODUCT_FILTER: "/products/filter",
    CONTACT: "/contact",
    ABOUT: "/about",
    BUY_HISTORY: "/buy-history",

    orderDetail: (id) => `/order/${id}`,
    productUser: (id) => `/products/${id}`,

    // Admin Paths
    ADMIN_LOGIN: "/login",

    ADMIN_DASHBOARD: "/dashboard",
    ADMIN_ANALYST: "/analyst",
    
    ADMIN_PRODUCTS: "/products",
    ADMIN_PRODUCT_ADD: "/products/add",
    ADMIN_PRODUCT_DETAIL: "/products/:id",
    ADMIN_PRODUCT_FIX: "/products/fix/:id",

    ADMIN_VOUCHERS: "/vouchers",
    ADMIN_CUSTOMERS: "/customers",
    
    productDetail: (id) => `/admin/products/${id}`,
    productFix: (id) => `/admin/products/fix/${id}`,
};