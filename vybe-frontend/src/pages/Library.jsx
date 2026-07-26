import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getUserPlaylists, getAllSongs } from '../services/api'
import { Heart, Plus, ArrowLeft } from 'lucide-react'
import { getArtistAvatar } from '../utils/artistAvatars'

function Library() {
  const [filter, setFilter] = useState('All')
  const [playlists, setPlaylists] = useState([])
  const [songs, setSongs] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('vybeUser'))

  const filters = ['All', 'Playlists', 'Artists', 'Albums']

  useEffect(() => {
    const fetchData = async () => {
      try {
        const songsRes = await getAllSongs()
        setSongs(songsRes.data)

        if (user) {
          const playlistsRes = await getUserPlaylists(user._id)
          setPlaylists(playlistsRes.data)
        }
      } catch (error) {
        console.error('Error fetching library data:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  // Liked Songs — special card
  const likedCard = {
    _id: 'liked-songs',
    name: 'Liked Songs',
    count: user?.likedSongs?.length || 0,
    isLiked: true,
    type: 'Liked',
    path: '/liked',
  }

  // Real playlists
  const playlistItems = playlists.map((pl) => ({
    _id: pl._id,
    name: pl.name,
    count: pl.songs.length,
    coverUrl: pl.coverUrl,
    type: 'Playlists',
    path: `/playlist/${pl._id}`,
  }))


  const artistsMap = {}
  songs.forEach((song) => {
    if (!artistsMap[song.artist]) {
      artistsMap[song.artist] = { name: song.artist, count: 0 }
    }
    artistsMap[song.artist].count += 1
  })
  const artistItems = Object.values(artistsMap).map((artist) => ({
    _id: `artist-${artist.name}`,
    name: artist.name,
    count: artist.count,
    coverUrl: getArtistAvatar(artist.name),
    type: 'Artists',
    path: `/artist/${encodeURIComponent(artist.name)}`,
    isCircle: true,
  }))

 
  const albumsMap = {}
  songs.forEach((song) => {
    if (!albumsMap[song.album]) {
      albumsMap[song.album] = { name: song.album, count: 0, coverUrl: song.coverUrl }
    }
    albumsMap[song.album].count += 1
  })
  const albumItems = Object.values(albumsMap).map((album) => ({
    _id: `album-${album.name}`,
    name: album.name,
    count: album.count,
    coverUrl: album.coverUrl,
    type: 'Albums',
    path: `/album/${encodeURIComponent(album.name)}`,
  }))

  const allItems = [likedCard, ...playlistItems, ...artistItems, ...albumItems]

  const displayedItems =
    filter === 'All' ? allItems : allItems.filter((item) => item.type === filter)

  return (
    <div className="px-4 md:px-8 pt-2 pb-10 min-w-0 max-w-full overflow-x-hidden">
      <div className="flex items-center gap-3 mb-5">
        <button
          onClick={() => navigate(-1)}
          className="text-gray-400 hover:text-vybe-pink cursor-pointer flex-shrink-0"
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-xl md:text-2xl font-bold text-gray-800 flex-1">Your Library</h1>
        <button
          onClick={() => navigate('/playlists')}
          className="flex items-center gap-1 text-vybe-pink text-sm font-semibold hover:underline cursor-pointer flex-shrink-0"
        >
          <Plus size={16} /> New Playlist
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-full text-sm font-semibold whitespace-nowrap transition cursor-pointer ${
              filter === f
                ? 'bg-vybe-pink text-white'
                : 'bg-white text-gray-500 border border-gray-200 hover:border-vybe-pink'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Grid */}
      {loading ? (
        <p className="text-gray-400">Loading your library...</p>
      ) : displayedItems.length === 0 ? (
        <p className="text-gray-400">Nothing here yet.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {displayedItems.map((item) => (
            <div
              key={item._id}
              onClick={() => navigate(item.path)}
              className="bg-white rounded-2xl p-4 cursor-pointer hover:shadow-md transition"
            >
              {item.isLiked ? (
                <div className="w-full aspect-square rounded-xl flex items-center justify-center mb-3 bg-gradient-to-br from-vybe-pink to-vybe-yellow">
                  <Heart size={32} className="text-white" fill="white" />
                </div>
              ) : (
                <img
                  src={item.coverUrl}
                  alt={item.name}
                  className={`w-full aspect-square object-cover mb-3 ${
                    item.isCircle ? 'rounded-full' : 'rounded-xl'
                  }`}
                />
              )}
              <p className="font-semibold text-gray-800 text-sm truncate">{item.name}</p>
              <p className="text-gray-400 text-xs truncate">{item.count} songs</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Library