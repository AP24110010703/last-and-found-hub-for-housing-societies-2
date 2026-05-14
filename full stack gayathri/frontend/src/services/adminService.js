import axios from 'axios';

const API_URL = 'http://localhost:5000/api/admin/';

// Get all users
const getAllUsers = async (token) => {
    const config = {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };
    const response = await axios.get(API_URL + 'users', config);
    return response.data;
};

// Delete user
const deleteUser = async (id, token) => {
    const config = {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };
    const response = await axios.delete(API_URL + `users/${id}`, config);
    return response.data;
};

// Get all posts
const getAllPosts = async (token) => {
    const config = {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };
    const response = await axios.get(API_URL + 'posts', config);
    return response.data;
};

// Delete post
const deletePost = async (id, token) => {
    const config = {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };
    const response = await axios.delete(API_URL + `posts/${id}`, config);
    return response.data;
};

const adminService = {
    getAllUsers,
    deleteUser,
    getAllPosts,
    deletePost,
};

export default adminService;
