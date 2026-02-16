import axiosInstance from './axiosInstance';

const userApi = {
    register: async (userData) => {
        const response = await axiosInstance.post('/auth/register', userData);
        return response.data;
    },
    login: async (email, password) => {
        const response = await axiosInstance.post('/auth/login', { email, password });
        return response.data;
    },

    getProfile: async () => {
        const response = await axiosInstance.get('/users/profile');
        return response.data;
    },

    getUsers: async (params = {}) => {
        const response = await axiosInstance.get('/users', { params });
        return response.data;
    },
    getUser: async (id) => {
        const response = await axiosInstance.get(`/users/${id}`);
        return response.data;
    },
    approveUser: async (id) => {
        const response = await axiosInstance.patch(`/users/${id}/approve`);
        return response.data;
    },
    updateUser: async (id, data) => {
        const response = await axiosInstance.put(`/users/${id}`, data);
        return response.data;
    },
    deleteUser: async (id) => {
        const response = await axiosInstance.delete(`/users/${id}`);
        return response.data;
    }
};

export default userApi;
