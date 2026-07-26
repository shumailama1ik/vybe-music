const mongoose = require('mongoose');

const trendingCategorySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    coverUrl: {
      type: String,
      required: true,
    },
    songs: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Song',
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model('TrendingCategory', trendingCategorySchema);