import api from './api';


export async function getPostLikes(postId) {
    const response = await api.get(`/like/${postId}`);
    return response.data;
}

export async function getUserLikes(userId) {
    const response = await api.get(`/like/user/${userId}`);
    return response.data;
}


export async function createLike(postId) {
    const response = await api.post(`/like/${postId}`);
    return response.data;
}


export async function deleteLike(postId) {
    const response = await api.delete(`/like/${postId}`);
    return response.data;
}