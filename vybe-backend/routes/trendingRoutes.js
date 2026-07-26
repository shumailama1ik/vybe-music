const express = require('express');
const router = express.Router();
const {
  getAllTrendingCategories,
  getTrendingCategoryById,
  createTrendingCategory,
  addSongToCategory,
} = require('../controllers/trendingController');

router.get('/', getAllTrendingCategories);
router.get('/:id', getTrendingCategoryById);
router.post('/', createTrendingCategory);
router.post('/:id/add-song', addSongToCategory);

module.exports = router;