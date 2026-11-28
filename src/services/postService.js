import api from './api';

export async function createPost(postBody) {
    const response = await api.post('/post', postBody);
    return response.data;
}

export async function getAllInterests() {
    const response = await api.get('/post/intrests');
    return response.data;
}