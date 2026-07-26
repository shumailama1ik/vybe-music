const axios = require('axios');

const API_URL = 'http://localhost:5000/api/trending';
const SONGS_URL = 'http://localhost:5000/api/songs';


const categories = [
  { title: 'Viral Hits', coverUrl: '/trending/viral-hits.jpg' },
  { title: 'Romantic Vibes', coverUrl: '/trending/romantic-vibes.jpg' },
  { title: 'Feel Good', coverUrl: '/trending/feel-good.jpg' },
  { title: 'Party Anthems', coverUrl: '/trending/party-anthems.jpg' },
  { title: 'Top 10 India', coverUrl: '/trending/top50-india.jpg' },
  { title: 'Summer Hits', coverUrl: '/trending/summer-hits.jpg' },
];

const seedTrending = async () => {
  const { data: allSongs } = await axios.get(SONGS_URL);

  if (allSongs.length === 0) {
    console.log('❌ Add songs first.');
    return;
  }

  for (const cat of categories) {
    try {
      const { data: newCategory } = await axios.post(API_URL, {
        title: cat.title,
        coverUrl: cat.coverUrl,
        songs: [],
      });
      console.log(`✅ Category created: ${cat.title}`);

      const shuffled = [...allSongs].sort(() => 0.5 - Math.random());
      const songsToAdd = shuffled.slice(0, 5);

      for (const song of songsToAdd) {
        await axios.post(`${API_URL}/${newCategory._id}/add-song`, {
          songId: song._id,
        });
      }
      console.log(`   → Added ${songsToAdd.length} songs to ${cat.title}`);
    } catch (error) {
      console.error(`❌ Failed for ${cat.title}: ${error.message}`);
    }
  }

  console.log('🎉 Trending categories seeding complete!');
};

seedTrending();