const express = require('express');
const router = express.Router();
const {
  getUserPlaylists,
  getPlaylistById,
  createPlaylist,
  addSongToPlaylist,
  removeSongFromPlaylist,
  deletePlaylist,
} = require('../controllers/playlistController');

router.get('/user/:userId', getUserPlaylists);
router.get('/:id', getPlaylistById);
router.post('/', createPlaylist);
router.post('/:id/add-song', addSongToPlaylist);
router.post('/:id/remove-song', removeSongFromPlaylist);
router.delete('/:id', deletePlaylist);

module.exports = router;