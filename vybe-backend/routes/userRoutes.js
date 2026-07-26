const express = require('express');
const router = express.Router();
const { toggleLikeSong, getLikedSongs } = require('../controllers/userController');

router.post('/:userId/like/:songId', toggleLikeSong);
router.get('/:userId/liked-songs', getLikedSongs);

module.exports = router;