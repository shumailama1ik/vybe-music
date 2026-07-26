import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getAllSongs, getAllTrendingCategories, getLikedSongs } from '../services/api'
import { usePlayer } from '../context/PlayerContext'
import { Heart, Star, Zap, Headphones, User } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import TrendingCard from '../components/TrendingCard'
import SongRow from '../components/SongRow'
import DailyMixCard from '../components/DailyMixCard'
import GenreTile from '../components/GenreTile'

const mixIcons = [Heart, Star, Zap, Headphones, User]
const mixColors = ['bg-pink-50', 'bg-yellow-50', 'bg-purple-50', 'bg-green-50', 'bg-orange-50']

function Home() {
  const [songs, setSongs] = useState([])
  const [trendingCategories, setTrendingCategories] = useState([])
  const [likedSongs, setLikedSongs] = useState([])
  const [recentlyPlayed, setRecentlyPlayed] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const { playSong, currentSong, getRecentlyPlayed } = usePlayer()
  const user = JSON.parse(localStorage.getItem('vybeUser'))

  useEffect(() => {
    const fetchData = async () => {
      try {
        const songsRes = await getAllSongs()
        setSongs(songsRes.data)

        const trendingRes = await getAllTrendingCategories()
        setTrendingCategories(trendingRes.data)

        if (user) {
          const likedRes = await getLikedSongs(user._id)
          setLikedSongs(likedRes.data)
        }
      } catch (error) {
        console.error('Error fetching data:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  useEffect(() => {
    setRecentlyPlayed(getRecentlyPlayed())

  }, [currentSong])

  const genreCounts = {}
  songs.forEach((song) => {
    genreCounts[song.genre] = (genreCounts[song.genre] || 0) + 1
  })
  const genres = Object.keys(genreCounts)

  const buildDailyMixes = () => {
    if (likedSongs.length === 0) return []

    const shuffled = [...likedSongs].sort(() => 0.5 - Math.random())
    const numMixes = Math.min(5, shuffled.length)
    const mixes = Array.from({ length: numMixes }, () => [])

    shuffled.forEach((song, idx) => {
      mixes[idx % numMixes].push(song)
    })

    return mixes.map((mixSongs, idx) => ({
      title: `Daily Mix ${idx + 1}`,
      icon: mixIcons[idx % mixIcons.length],
      color: mixColors[idx % mixColors.length],
      songs: mixSongs,
    }))
  }

  const dailyMixes = buildDailyMixes()

  const handleSongClick = (song) => {
    playSong(song, songs)
  }

  const handleGenreClick = (genre) => {
    navigate(`/genre/${genre}`)
  }

  const handleTrendingClick = (categoryId) => {
    navigate(`/trending/${categoryId}`)
  }

  const handleMixClick = (mix) => {
    if (mix.songs.length === 0) return
    playSong(mix.songs[0], mix.songs)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <p className="text-vybe-pink font-semibold text-xl">Loading VYBE...</p>
      </div>
    )
  }

  return (
    <div className="px-4 md:px-8 pt-2 pb-10 min-w-0 max-w-full overflow-x-hidden">
      <h1 className="text-xl md:text-3xl font-bold text-gray-800 mb-5 md:mb-8 truncate">
        Good morning, {user ? user.name : 'Guest'} 👋
      </h1>

      {/* Trending Now */}
      <section className="mb-7 md:mb-10 min-w-0">
        <SectionHeader title="Trending Now" viewAllPath="/trending" />
        <div className="flex gap-3 md:gap-4 overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0">
          {trendingCategories.map((cat) => (
            <TrendingCard
              key={cat._id}
              title={cat.title}
              subtitle={`${cat.songs.length} songs`}
              image={cat.coverUrl}
              gradient="bg-pink-50"
              onClick={() => handleTrendingClick(cat._id)}
            />
          ))}
        </div>
      </section>

      {/* New Releases */}
      <section className="mb-7 md:mb-10 min-w-0">
        <SectionHeader title="New Releases" viewAllPath="/new-releases" />
        <div className="flex gap-3 md:gap-4 overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0">
          {songs.map((song) => (
            <SongRow key={song._id} song={song} onClick={handleSongClick} />
          ))}
        </div>
      </section>

      {/* Made For You */}
      <section className="mb-7 md:mb-10 min-w-0">
        <SectionHeader title="Made For You" />
        {dailyMixes.length === 0 ? (
          <div className="bg-white rounded-2xl p-5 text-center">
            <p className="text-gray-400 text-sm">
              Like some songs to get personalized mixes here! ❤️
            </p>
          </div>
        ) : (
          <div className="flex gap-3 md:gap-4 overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0">
            {dailyMixes.map((mix) => (
              <DailyMixCard
                key={mix.title}
                title={mix.title}
                icon={mix.icon}
                color={mix.color}
                onClick={() => handleMixClick(mix)}
              />
            ))}
          </div>
        )}
      </section>

      {/* Recently Played */}
      <section className="mb-7 md:mb-10 min-w-0">
        <SectionHeader title="Recently Played" />
        {recentlyPlayed.length === 0 ? (
          <div className="bg-white rounded-2xl p-5 text-center">
            <p className="text-gray-400 text-sm">
              Play a song to see it here!
            </p>
          </div>
        ) : (
          <div className="flex gap-3 md:gap-4 overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0">
            {recentlyPlayed.map((song) => (
              <SongRow
                key={song._id}
                song={song}
                onClick={() => playSong(song, recentlyPlayed)}
              />
            ))}
          </div>
        )}
      </section>

      {/* Browse By Genre */}
      <section className="min-w-0">
        <h2 className="text-base md:text-lg font-bold text-gray-800 mb-3 md:mb-4">
          Browse By Genre
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
          {genres.map((genre) => (
            <GenreTile
              key={genre}
              genre={genre}
              count={genreCounts[genre]}
              onClick={handleGenreClick}
            />
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home