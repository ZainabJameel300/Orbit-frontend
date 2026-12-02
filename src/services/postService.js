import api from './api';

export async function createPost(postBody) {
    const response = await api.post('/post', postBody);
    return response.data;
}

export async function getAllPosts(){
    const respone = await api.get('/post')
    return respone.data
}

export async function getForYouPosts(){
    const respone = await api.get('/post/for-you')
    return respone.data
}

export async function getFollowingsPosts(){
    const respone = await api.get('/post/following')
    return respone.data
}

export async function getPostById(postId){
    const respone = await api.get(`/post/${postId}`)
    return respone.data
}

export async function getMyPosts(){
    const respone = await api.get(`/post/my-posts`)
    return respone.data
}

export async function getPostsByUserId(userId){
    const response = await api.get(`/post/user/${userId}`)
    return response.data
}

export async function UpdatePost(postId,postBody){
    const respone = await api.put(`/post/${postId}`,postBody)
    return respone.data
}

export async function DeletePost(postId){
    const respone = await api.delete(`/post/${postId}`)
    return respone.data
}

export async function getAllProfiles(){
    const respone = await api.get('/profile')
    return respone.data
}


//intrest services functions
export async function getAllInterests() {
    const response = await api.get('/post/intrests');
    return response.data;
}