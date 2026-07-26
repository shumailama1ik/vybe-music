const express = require('express');
const router = express.Router();
const {
  getAllSongs,
  getSongsByGenre,
  getSongById,
  addSong,
  getSongsByArtist,
  getSongsByAlbum,
} = require('../controllers/songController');

router.get('/', getAllSongs);
router.get('/genre/:genre', getSongsByGenre);
router.get('/artist/:artistName', getSongsByArtist);
router.get('/album/:albumName', getSongsByAlbum);
router.get('/:id', getSongById);
router.post('/', addSong);

module.exports = router;