import api from './api'

export async function getProfileById(profileId) {
    const response = await api.get(`/profile/${profileId}`)
    return response.data
}