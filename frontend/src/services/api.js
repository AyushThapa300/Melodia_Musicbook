import axios from 'axios'

const API = axios.create({ baseURL: 'http://127.0.0.1:8000/api' })

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

API.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config
    if (error.response?.status === 401 && !original._retry) {
      original._retry = true
      try {
        const refresh = localStorage.getItem('refresh_token')
        const { data } = await axios.post('http://127.0.0.1:8000/api/auth/token/refresh/', { refresh })
        localStorage.setItem('access_token', data.access)
        original.headers.Authorization = `Bearer ${data.access}`
        return API(original)
      } catch {
        localStorage.clear()
        window.location.href = '/login'
      }
    }
    return Promise.reject(error)
  }
)

export const register = (data) => API.post('/auth/register/', data)
export const login = (data) => API.post('/auth/login/', data)
export const getMe = () => API.get('/auth/me/')

export const getSongs = (params) => API.get('/songs/', { params })
export const getMySongs = () => API.get('/songs/mine/')
export const uploadSong = (formData) => API.post('/songs/upload/', formData, {
  headers: { 'Content-Type': 'multipart/form-data' }
})
export const deleteSong = (id) => API.delete(`/songs/${id}/`)
export const playSong = (id) => API.post(`/songs/${id}/play/`)

export const getPlaylists = () => API.get('/playlists/')
export const createPlaylist = (data) => API.post('/playlists/', data)
export const getPlaylist = (id) => API.get(`/playlists/${id}/`)
export const updatePlaylist = (id, data) => API.patch(`/playlists/${id}/`, data)
export const deletePlaylist = (id) => API.delete(`/playlists/${id}/`)
export const addSongToPlaylist = (playlistId, songId) =>
  API.post(`/playlists/${playlistId}/add-song/`, { song_id: songId })
export const removeSongFromPlaylist = (playlistId, songId) =>
  API.delete(`/playlists/${playlistId}/remove-song/${songId}/`)

export default API
