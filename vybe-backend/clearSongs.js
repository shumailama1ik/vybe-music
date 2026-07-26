const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Song = require('./models/Song');

dotenv.config();

const clearSongs = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const result = await Song.deleteMany({});
    console.log(`🗑️ Deleted ${result.deletedCount} songs`);
    process.exit();
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
};

clearSongs();