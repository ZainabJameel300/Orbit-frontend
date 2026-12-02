import api from './api';


export async function getUserBookmarks() {
    const response = await api.get('/bookmark');
    return response.data;
}

export async function getUserBookmarksById(userId) {
    const response = await api.get(`/bookmark/user/${userId}`);
    return response.data;
}


export async function createBookmark(postId) {
    const response = await api.post(`/bookmark/${postId}`);
    return response.data;
}


export async function deleteBookmark(postId) {
    const response = await api.delete(`/bookmark/${postId}`);
    return response.data;
}