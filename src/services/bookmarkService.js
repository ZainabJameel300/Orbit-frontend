import api from './api';


export async function getUserBookmarks() {
    const response = await api.get('/bookmarks');
    return response.data;
}


export async function createBookmark(postId) {
    const response = await api.post(`/bookmarks/${postId}`);
    return response.data;
}


export async function deleteBookmark(postId) {
    const response = await api.delete(`/bookmarks/${postId}`);
    return response.data;
}