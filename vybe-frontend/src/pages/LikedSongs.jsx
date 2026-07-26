import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getLikedSongs } from '../services/api'
import { usePlayer } from '../context/PlayerContext'
import { Heart, Play } from 'lucide-react'

function LikedSongs() {
  const [songs, setSongs] = useState([])
  const [loading, setLoading] = useState(true)
  const { playSong } = usePlayer()
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('vybeUser'))

  const fetchLiked = async () => {
    if (!user) {
      navigate('/login')
      return
    }
    try {
      const { data } = await getLikedSongs(user._id)
      setSongs(data)
    } catch (error) {
      console.error('Error fetching liked songs:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchLiked()
  }, [])

  const handleSongClick = (song) => {
    playSong(song, songs)
  }

  if (loading) {
    return <p className="text-gray-400 px-4 md:px-8 pt-4">Loading liked songs...</p>
  }

  return (
    <div className="px-4 md:px-8 pt-2 pb-10 min-w-0 max-w-full overflow-x-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4 md:gap-6 mb-8">
        <div className="w-32 h-32 md:w-48 md:h-48 rounded-2xl bg-gradient-to-br from-vybe-pink to-vybe-yellow flex items-center justify-center shadow-md flex-shrink-0">
          <Heart size={56} className="text-white" fill="white" />
        </div>
        <div>
          <p className="text-xs text-gray-400 font-semibold uppercase mb-1">Playlist</p>
          <h1 className="text-2xl md:text-4xl font-bold text-gray-800 mb-2">Liked Songs</h1>
          <p className="text-gray-400 text-sm">{songs.length} songs</p>
        </div>
      </div>

      {/* Songs List */}
      {songs.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-400 mb-4">You haven't liked any songs yet.</p>
          <button
            onClick={() => navigate('/search')}
            className="bg-vybe-pink text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:opacity-90 transition"
          >
            Browse Songs
          </button>
        </div>
      ) : (
        <div className="space-y-2">
          {songs.map((song, idx) => (
            <div
              key={song._id}
              onClick={() => handleSongClick(song)}
              className="flex items-center gap-3 md:gap-4 bg-white rounded-xl p-2 md:p-3 hover:shadow-sm transition cursor-pointer"
            >
              <span className="text-gray-300 text-sm w-5 text-center flex-shrink-0">
                {idx + 1}
              </span>
              <img
                src={song.coverUrl}
                alt={song.title}
                className="w-10 h-10 md:w-12 md:h-12 rounded-lg object-cover flex-shrink-0"
              />
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-gray-800 text-sm truncate">{song.title}</p>
                <p className="text-gray-400 text-xs truncate">{song.artist}</p>
              </div>
              <button className="text-vybe-pink p-2 flex-shrink-0">
                <Play size={16} fill="currentColor" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default LikedSongs