import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getPlaylistById, removeSongFromPlaylist } from '../services/api'
import { usePlayer } from '../context/PlayerContext'
import { Play, Trash2, ArrowLeft } from 'lucide-react'

function PlaylistDetail() {
  const { id } = useParams()
  const [playlist, setPlaylist] = useState(null)
  const [loading, setLoading] = useState(true)
  const { playSong } = usePlayer()
  const navigate = useNavigate()

  const fetchPlaylist = async () => {
    try {
      const { data } = await getPlaylistById(id)
      setPlaylist(data)
    } catch (error) {
      console.error('Error fetching playlist:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPlaylist()
  }, [id])

  const handleRemoveSong = async (songId) => {
    try {
      await removeSongFromPlaylist(id, songId)
      fetchPlaylist()
    } catch (error) {
      console.error('Error removing song:', error)
    }
  }

  if (loading) {
    return <p className="text-gray-400 px-8 pt-4">Loading playlist...</p>
  }

  if (!playlist) {
    return <p className="text-gray-400 px-8 pt-4">Playlist not found.</p>
  }

  return (
    <div className="px-4 md:px-8 pt-2 pb-10 min-w-0 max-w-full overflow-x-hidden">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1 text-gray-500 hover:text-vybe-pink mb-4 text-sm"
      >
        <ArrowLeft size={16} /> Back
      </button>

      {/* Playlist Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4 md:gap-6 mb-8">
        <img
          src={playlist.coverUrl}
          alt={playlist.name}
          className="w-32 h-32 md:w-48 md:h-48 rounded-2xl object-cover shadow-md flex-shrink-0"
        />
        <div>
          <p className="text-xs text-gray-400 font-semibold uppercase mb-1">
            {playlist.isPublic ? 'Public Playlist' : 'Private Playlist'}
          </p>
          <h1 className="text-2xl md:text-4xl font-bold text-gray-800 mb-2">
            {playlist.name}
          </h1>
          <p className="text-gray-400 text-sm">{playlist.songs.length} songs</p>
        </div>
      </div>

      {/* Songs List */}
      {playlist.songs.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-400 mb-4">No songs in this playlist yet.</p>
          <button
            onClick={() => navigate('/search')}
            className="bg-vybe-pink text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:opacity-90 transition cursor-pointer"
          >
            Browse Songs to Add
          </button>
        </div>
      ) : (
        <div className="space-y-2">
          {playlist.songs.map((song, idx) => (
            <div
              key={song._id}
              className="flex items-center gap-3 md:gap-4 bg-white rounded-xl p-2 md:p-3 hover:shadow-sm transition group"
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
              <button
                onClick={() => playSong(song, playlist.songs)}
                className="text-vybe-pink p-2 flex-shrink-0"
              >
                <Play size={16} fill="currentColor" />
              </button>
              <button
                onClick={() => handleRemoveSong(song._id)}
                className="text-gray-300 hover:text-red-400 p-2 flex-shrink-0 opacity-0 group-hover:opacity-100 transition"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default PlaylistDetail