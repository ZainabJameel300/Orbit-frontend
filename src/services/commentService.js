import api from './api';

export async function createComment(commentBody,postId) {
    const response = await api.post(`/comment/${postId}`,commentBody);
    return response.data;
}

export async function getMyComments(){
    const respone = await api.get('/comment/my-comments')
    return respone.data
}

export async function getPostComments(postId){
    const respone = await api.get(`/comment/${postId}`)
    return respone.data
}

export async function deleteComment(commentId){
    const respone = await api.delete(`/comment/${commentId}`)
    return respone.data
}

