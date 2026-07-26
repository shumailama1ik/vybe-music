const mongoose = require('mongoose');

const songSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    artist: {
      type: String,
      required: true,
    },
    album: {
      type: String,
      default: '',
    },
    genre: {
      type: String,
      required: true,
    },
    duration: {
      type: Number, 
      required: true,
    },
    audioUrl: {
      type: String,
      required: true,
    },
    coverUrl: {
      type: String,
      required: true,
    },
    lyrics: {
      type: String,
      default: '',
    },
    plays: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Song', songSchema);