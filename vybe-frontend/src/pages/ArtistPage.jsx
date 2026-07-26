import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getSongsByArtist } from '../services/api'
import { usePlayer } from '../context/PlayerContext'
import { Mic2, ArrowLeft, Play } from 'lucide-react'
import { getArtistAvatar } from '../utils/artistAvatars'

function ArtistPage() {
  const { artistName } = useParams()
  const [songs, setSongs] = useState([])
  const [loading, setLoading] = useState(true)
  const { playSong } = usePlayer()
  const navigate = useNavigate()

  useEffect(() => {
    const fetchSongs = async () => {
      try {
        const { data } = await getSongsByArtist(artistName)
        setSongs(data)
      } catch (error) {
        console.error('Error fetching artist songs:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchSongs()
  }, [artistName])

  const handleSongClick = (song) => {
    playSong(song, songs)
  }

  return (
    <div className="px-4 md:px-8 pt-2 pb-10 min-w-0 max-w-full overflow-x-hidden">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1 text-gray-500 hover:text-vybe-pink mb-4 text-sm"
      >
        <ArrowLeft size={16} /> Back
      </button>

      {/* Artist Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4 md:gap-6 mb-8">
       <div className="w-32 h-32 md:w-48 md:h-48 rounded-full shadow-md flex-shrink-0 overflow-hidden">
  <img
    src={getArtistAvatar(artistName)}
    alt={artistName}
    className="w-full h-full object-cover"
  />
</div>
        <div>
          <p className="text-xs text-gray-400 font-semibold uppercase mb-1">Artist</p>
          <h1 className="text-2xl md:text-4xl font-bold text-gray-800 mb-2">{artistName}</h1>
          <p className="text-gray-400 text-sm">{songs.length} songs</p>
        </div>
      </div>

      {/* Songs List */}
      {loading ? (
        <p className="text-gray-400">Loading songs...</p>
      ) : songs.length === 0 ? (
        <p className="text-gray-400">No songs found for this artist.</p>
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
                <p className="text-gray-400 text-xs truncate">{song.album}</p>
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

export default ArtistPage