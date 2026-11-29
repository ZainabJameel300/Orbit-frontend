import api from './api';


export async function getPostLikes(postId) {
    const response = await api.get(`/likes/${postId}`);
    return response.data;
}


export async function createLike(postId) {
    const response = await api.post(`/likes/${postId}`);
    return response.data;
}


export async function deleteLike(postId) {
    const response = await api.delete(`/likes/${postId}`);
    return response.data;
}