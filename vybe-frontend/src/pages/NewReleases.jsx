import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getAllSongs } from '../services/api'
import { usePlayer } from '../context/PlayerContext'
import SongCard from '../components/SongCard'
import { ArrowLeft } from 'lucide-react'

function NewReleases() {
  const [songs, setSongs] = useState([])
  const [loading, setLoading] = useState(true)
  const { playSong } = usePlayer()
  const navigate = useNavigate()

  useEffect(() => {
    const fetchSongs = async () => {
      try {
        const { data } = await getAllSongs()
      
        const sorted = [...data].sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        )
        setSongs(sorted)
      } catch (error) {
        console.error('Error fetching songs:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchSongs()
  }, [])

  const handleSongClick = (song) => {
    playSong(song, songs)
  }

  return (
    <div className="px-4 md:px-8 pt-2 pb-10 min-w-0 max-w-full overflow-x-hidden">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1 text-gray-500 hover:text-vybe-pink mb-4 text-sm cursor-pointer"
      >
        <ArrowLeft size={16} /> Back
      </button>

      <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">New Releases</h1>

      {loading ? (
        <p className="text-gray-400">Loading songs...</p>
      ) : songs.length === 0 ? (
        <p className="text-gray-400">No songs found.</p>
      ) : (
        <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
          {songs.map((song) => (
            <SongCard key={song._id} song={song} onClick={handleSongClick} />
          ))}
        </div>
      )}
    </div>
  )
}

export default NewReleases