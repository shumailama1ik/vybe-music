const TrendingCategory = require('../models/TrendingCategory');

const getAllTrendingCategories = async (req, res) => {
  try {
    const categories = await TrendingCategory.find().populate('songs');
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


const getTrendingCategoryById = async (req, res) => {
  try {
    const category = await TrendingCategory.findById(req.params.id).populate('songs');
    if (!category) return res.status(404).json({ message: 'Category not found' });
    res.json(category);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Create new trending category
const createTrendingCategory = async (req, res) => {
  try {
    const category = await TrendingCategory.create(req.body);
    res.status(201).json(category);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Add song to a trending category
const addSongToCategory = async (req, res) => {
  try {
    const { songId } = req.body;
    const category = await TrendingCategory.findById(req.params.id);
    if (!category) return res.status(404).json({ message: 'Category not found' });

    if (!category.songs.includes(songId)) {
      category.songs.push(songId);
      await category.save();
    }

    const updated = await TrendingCategory.findById(req.params.id).populate('songs');
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllTrendingCategories,
  getTrendingCategoryById,
  createTrendingCategory,
  addSongToCategory,
};