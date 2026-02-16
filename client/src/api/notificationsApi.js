import axiosInstance from "./axiosInstance";

const notificationsApi = {
    getAll: async () => {
        const response = await axiosInstance.get("/notifications");
        return response.data;
    },
    approve: async (id) => {
        const response = await axiosInstance.put(`/notifications/${id}`);
        return response.data;
    },
    reject: async (id) => {
        const response = await axiosInstance.delete(`/notifications/${id}`);
        return response.data;
    }
};

export default notificationsApi;
