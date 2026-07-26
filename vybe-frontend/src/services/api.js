import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});


export const signup = (userData) => API.post('/auth/signup', userData);
export const login = (userData) => API.post('/auth/login', userData);
export const getAllSongs = () => API.get('/songs');
export const getSongsByGenre = (genre) => API.get(`/songs/genre/${genre}`);
export const getSongById = (id) => API.get(`/songs/${id}`);

export const getUserPlaylists = (userId) => API.get(`/playlists/user/${userId}`);
export const getPlaylistById = (id) => API.get(`/playlists/${id}`);
export const createPlaylist = (data) => API.post('/playlists', data);
export const addSongToPlaylist = (playlistId, songId) =>
  API.post(`/playlists/${playlistId}/add-song`, { songId });
export const removeSongFromPlaylist = (playlistId, songId) =>
  API.post(`/playlists/${playlistId}/remove-song`, { songId });
export const deletePlaylist = (id) => API.delete(`/playlists/${id}`);
export const toggleLikeSong = (userId, songId) => API.post(`/users/${userId}/like/${songId}`);
export const getLikedSongs = (userId) => API.get(`/users/${userId}/liked-songs`);
export const getSongsByArtist = (artistName) => API.get(`/songs/artist/${artistName}`);
export const getSongsByAlbum = (albumName) => API.get(`/songs/album/${albumName}`);
export const getAllTrendingCategories = () => API.get('/trending');
export const getTrendingCategoryById = (id) => API.get(`/trending/${id}`);

export default API;