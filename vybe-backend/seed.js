const axios = require('axios');

const API_URL = 'http://localhost:5000/api/songs';

const audioTracks = [
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3',
];


const genreData = {
  Pop: [
    { title: 'Sunny Day', artist: 'Ava Monroe' },
    { title: 'Golden Hour', artist: 'Ava Monroe' },
    { title: 'Neon Lights', artist: 'Jaxon Reed' },
    { title: 'Candy Skies', artist: 'Jaxon Reed' },
    { title: 'Bubblegum', artist: 'Luna Skye' },
    { title: 'Starlight Dance', artist: 'Luna Skye' },
  ],
  Rock: [
    { title: 'Electric Storm', artist: 'Kane Riggs' },
    { title: 'Thunder Road', artist: 'Kane Riggs' },
    { title: 'Wild Fire', artist: 'Iron Echo' },
    { title: 'Broken Chains', artist: 'Iron Echo' },
    { title: 'Midnight Riot', artist: 'Dez Calloway' },
    { title: 'Steel Heart', artist: 'Dez Calloway' },
  ],
  'Lo-fi': [
    { title: 'Midnight Coffee', artist: 'Milo Rain' },
    { title: 'Rainy Window', artist: 'Milo Rain' },
    { title: 'Slow Mornings', artist: 'Nora Blue' },
    { title: 'Study Session', artist: 'Nora Blue' },
    { title: 'Quiet Streets', artist: 'Wesley Frost' },
    { title: 'Soft Focus', artist: 'Wesley Frost' },
  ],
  Bollywood: [
    { title: 'Dil Ki Baat', artist: 'Arjun Vashisht' },
    { title: 'Rangeen Sapne', artist: 'Arjun Vashisht' },
    { title: 'Yaadon Ka Mausam', artist: 'Meera Chopra' },
    { title: 'Ishq Wala Pyaar', artist: 'Meera Chopra' },
    { title: 'Zindagi Gulzar', artist: 'Rohan Malhotra' },
    { title: 'Chaandni Raat', artist: 'Rohan Malhotra' },
  ],
  'Hip-Hop': [
    { title: 'Street Flow', artist: 'Trey Bandz' },
    { title: 'Concrete Dreams', artist: 'Trey Bandz' },
    { title: 'Night Hustle', artist: 'Zane Cross' },
    { title: 'Big City Lights', artist: 'Zane Cross' },
    { title: 'No Sleep', artist: 'Kadeem Storm' },
    { title: 'Rise Up', artist: 'Kadeem Storm' },
  ],
  EDM: [
    { title: 'Pulse Drop', artist: 'Kira Volt' },
    { title: 'Neon Rush', artist: 'Kira Volt' },
    { title: 'Bass Wave', artist: 'Theo Nyx' },
    { title: 'Electric Sky', artist: 'Theo Nyx' },
    { title: 'Festival Nights', artist: 'DJ Solace' },
    { title: 'Sunset Rave', artist: 'DJ Solace' },
  ],
};

const seedSongs = async () => {
  let trackIndex = 0;

  for (const genre of Object.keys(genreData)) {
    for (const item of genreData[genre]) {
      const song = {
        title: item.title,
        artist: item.artist,
        album: `${genre} Collection`,
        genre: genre,
        duration: 180 + Math.floor(Math.random() * 60),
        audioUrl: audioTracks[trackIndex % audioTracks.length],
        coverUrl: `https://picsum.photos/seed/${genre}${item.title}/400/400`,
        lyrics: `${item.title} - sample lyrics line 1\nSample lyrics line 2`,
      };

      try {
        await axios.post(API_URL, song);
        console.log(`✅ Added: ${song.title} by ${song.artist} (${genre})`);
      } catch (error) {
        console.error(`❌ Failed: ${song.title} - ${error.message}`);
      }

      trackIndex++;
    }
  }

  console.log('🎉 Seeding complete!');
};

seedSongs();