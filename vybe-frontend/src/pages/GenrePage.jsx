import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getSongsByGenre } from '../services/api'
import SongCard from '../components/SongCard'
import { usePlayer } from '../context/PlayerContext'

function GenrePage() {
  const { genreName } = useParams()
  const [songs, setSongs] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchSongs = async () => {
      try {
        const { data } = await getSongsByGenre(genreName)
        setSongs(data)
      } catch (error) {
        console.error('Error fetching genre songs:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchSongs()
  }, [genreName])

 const { playSong } = usePlayer()

const handleSongClick = (song) => {
  playSong(song, songs)
  navigate(`/song/${song._id}`)
}

  return (
    <div className="min-h-screen bg-vybe-cream pb-24">
      <div className="px-6 py-6">
        <button
          onClick={() => navigate('/')}
          className="text-vybe-pink font-semibold mb-4"
        >
          ← Back
        </button>
        <h1 className="text-3xl font-bold text-gray-800 mb-6">{genreName}</h1>

        {loading ? (
          <p className="text-gray-500">Loading songs...</p>
        ) : songs.length === 0 ? (
          <p className="text-gray-500">No songs found in this genre.</p>
        ) : (
          <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
            {songs.map((song) => (
              <SongCard key={song._id} song={song} onClick={handleSongClick} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default GenrePage