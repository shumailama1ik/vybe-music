const User = require('../models/User');

// @desc Toggle like/unlike a song
const toggleLikeSong = async (req, res) => {
  try {
    const { userId, songId } = req.params;
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const alreadyLiked = user.likedSongs.includes(songId);

    if (alreadyLiked) {
      user.likedSongs = user.likedSongs.filter((id) => id.toString() !== songId);
    } else {
      user.likedSongs.push(songId);
    }

    await user.save();
    res.json({ likedSongs: user.likedSongs, liked: !alreadyLiked });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get all liked songs (populated) of a user
const getLikedSongs = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId).populate('likedSongs');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user.likedSongs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { toggleLikeSong, getLikedSongs };