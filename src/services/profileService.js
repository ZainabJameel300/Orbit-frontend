import api from './api'

export async function getProfileById(profileId) {
    const response = await api.get(`/profile/${profileId}`)
    return response.data
}

export async function getFollowingCount(profileId) {
    const response = await api.get(`/profile/${profileId}/following`)
    return response.data
}   

export async function getFollowersCount(profileId) {
    const response = await api.get(`/profile/${profileId}/followers`)
    return response.data
}   

export async function updateProfile(profileId, profileBody) {
    const response = await api.put(`/profile/${profileId}`, profileBody)
    return response.data
}

export async function uploadProfileAsset(profileId, imageType, image) {
    const formData = new FormData()
    formData.append(`${imageType}Image`, image)
    const response = await api.post(`/profile/${profileId}/${imageType}-image`, formData)
    return response.data
}

export async function follow(profileId){
    const responce = await api.post(`/profile/${profileId}/follow`)
    return responce.data
}

export async function unfollow(profileId){
    const responce = await api.post(`/profile/${profileId}/unfollow`)
    return responce.data
}