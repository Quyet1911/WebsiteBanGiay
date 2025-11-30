import axiosClient from "@apis/axiosClient";

const buyApi = {
    buy: (data) => {
        const url = '/api/Orders/buyToCart';
        return axiosClient.post(url, data);
    }
};

export default buyApi;