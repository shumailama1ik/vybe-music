import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { getAllSongs } from '../services/api'
import { usePlayer } from '../context/PlayerContext'
import SongCard from '../components/SongCard'

function Search() {
  const [allSongs, setAllSongs] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''
  const { playSong } = usePlayer()

  useEffect(() => {
    const fetchSongs = async () => {
      try {
        const { data } = await getAllSongs()
        setAllSongs(data)
      } catch (error) {
        console.error('Error fetching songs:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchSongs()
  }, [])

  const filteredSongs = query.trim()
    ? allSongs.filter(
        (song) =>
          song.title.toLowerCase().includes(query.toLowerCase()) ||
          song.artist.toLowerCase().includes(query.toLowerCase()) ||
          song.genre.toLowerCase().includes(query.toLowerCase())
      )
    : allSongs

  const handleSongClick = (song) => {
  playSong(song, filteredSongs)
}

  return (
    <div className="px-4 md:px-8 pt-2 pb-10 min-w-0 max-w-full overflow-x-hidden">
      <h2 className="text-base md:text-lg font-bold text-gray-800 mb-4">
        {query.trim() ? `Results for "${query}"` : 'Browse All Songs'}
      </h2>

      {loading ? (
        <p className="text-gray-400">Loading songs...</p>
      ) : filteredSongs.length === 0 ? (
        <p className="text-gray-400">No songs found. Try a different search.</p>
      ) : (
        <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
          {filteredSongs.map((song) => (
            <SongCard key={song._id} song={song} onClick={handleSongClick} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Search