const Song = require('../models/Song');

// @desc Get all songs
const getAllSongs = async (req, res) => {
  try {
    const songs = await Song.find();
    res.json(songs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get songs by genre
const getSongsByGenre = async (req, res) => {
  try {
    const songs = await Song.find({ genre: req.params.genre });
    res.json(songs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get songs by artist name
const getSongsByArtist = async (req, res) => {
  try {
    const songs = await Song.find({ artist: req.params.artistName });
    res.json(songs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get songs by album name
const getSongsByAlbum = async (req, res) => {
  try {
    const songs = await Song.find({ album: req.params.albumName });
    res.json(songs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get single song
const getSongById = async (req, res) => {
  try {
    const song = await Song.findById(req.params.id);
    if (!song) return res.status(404).json({ message: 'Song not found' });
    res.json(song);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Add a new song (admin use)
const addSong = async (req, res) => {
  try {
    const song = await Song.create(req.body);
    res.status(201).json(song);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAllSongs, getSongsByGenre, getSongById, addSong, getSongsByArtist, getSongsByAlbum };