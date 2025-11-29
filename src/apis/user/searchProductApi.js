import axiosClient from "@apis/axiosClient";

const searchProductApi = {
    search: (keyword) => {
        // VITE_API_SEARCH_PRODUCT = "http://localhost:5027/api/Products/search"

        return axiosClient.get("/api/Products/search", {
            params: {
                keyword: keyword,
            },
        });
    },
};

export default searchProductApi;
