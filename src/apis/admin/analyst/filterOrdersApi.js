import axiosClient from "@apis/axiosClient";

const filterOrdersApi = {
    getOrdersByStatus: (params) => {
        return axiosClient.get(import.meta.env.VITE_API_ORDERS_BY_STATUS, {
            params,
            paramsSerializer: (params) => {
                const searchParams = new URLSearchParams();
                for (const key in params) {
                    const value = params[key];
                    if (value !== null && value !== undefined) {
                        if (Array.isArray(value)) {
                            value.forEach(val => searchParams.append(key, val));
                        } else {
                            searchParams.append(key, value);
                        }
                    }
                }
                return searchParams.toString();
            }
        });
    }
}

export default filterOrdersApi;