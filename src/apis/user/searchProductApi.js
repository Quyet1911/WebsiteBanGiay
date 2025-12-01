import axiosClient from "@apis/axiosClient";

const searchProductApi = {
    search: (keyword) => {

        return axiosClient.get("/api/Products/search", {
            params: {
                keyword: keyword,
            },
        });
    },
};

export default searchProductApi;
