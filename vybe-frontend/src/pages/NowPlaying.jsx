import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getSongById, getUserPlaylists, addSongToPlaylist } from '../services/api'
import { usePlayer } from '../context/PlayerContext'
import { ListPlus, X, Check, Play, Pause } from 'lucide-react'
import { toggleLikeSong } from '../services/api'
import { Heart } from 'lucide-react'

function NowPlaying() {
  const { id } = useParams()
  const [song, setSong] = useState(null)
  const [showPlaylistModal, setShowPlaylistModal] = useState(false)
  const [playlists, setPlaylists] = useState([])
  const [addedTo, setAddedTo] = useState(null)
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('vybeUser'))
  const { currentSong, isPlaying, playSong, togglePlay } = usePlayer()
  const [liked, setLiked] = useState(false)

useEffect(() => {
  const fetchSong = async () => {
    try {
      const { data } = await getSongById(id)
      setSong(data)
      if (user && user.likedSongs) {
        setLiked(user.likedSongs.includes(data._id))
      }
      if (currentSong?._id !== data._id) {
        playSong(data)
      }
    } catch (error) {
      console.error('Error fetching song:', error)
    }
  }
  fetchSong()
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [id])

const handleToggleLike = async () => {
  if (!user) {
    navigate('/login')
    return
  }
  try {
    const { data } = await toggleLikeSong(user._id, song._id)
    setLiked(data.liked)
    
    const updatedUser = { ...user, likedSongs: data.likedSongs }
    localStorage.setItem('vybeUser', JSON.stringify(updatedUser))
  } catch (error) {
    console.error('Error toggling like:', error)
  }
}

  useEffect(() => {
    const fetchSong = async () => {
      try {
        const { data } = await getSongById(id)
        setSong(data)

        
        if (currentSong?._id !== data._id) {
          playSong(data)
        }
      } catch (error) {
        console.error('Error fetching song:', error)
      }
    }
    fetchSong()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  const openPlaylistModal = async () => {
    if (!user) {
      navigate('/login')
      return
    }
    try {
      const { data } = await getUserPlaylists(user._id)
      setPlaylists(data)
      setShowPlaylistModal(true)
    } catch (error) {
      console.error('Error fetching playlists:', error)
    }
  }

  const handleAddToPlaylist = async (playlistId) => {
    try {
      await addSongToPlaylist(playlistId, song._id)
      setAddedTo(playlistId)
      setTimeout(() => {
        setShowPlaylistModal(false)
        setAddedTo(null)
      }, 800)
    } catch (error) {
      console.error('Error adding song to playlist:', error)
    }
  }

  if (!song) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-vybe-pink font-semibold">Loading song...</p>
      </div>
    )
  }

  
  const isThisSongPlaying = currentSong?._id === song._id && isPlaying

  return (
    <div className="min-h-[80vh] flex flex-col items-center px-4 md:px-6 py-6 md:py-8">
      <button
        onClick={() => navigate(-1)}
        className="self-start text-vybe-pink font-semibold mb-4 md:mb-6 text-sm md:text-base"
      >
        ← Back
      </button>

      <img
        src={song.coverUrl}
        alt={song.title}
        className="w-48 h-48 md:w-64 md:h-64 rounded-2xl md:rounded-3xl shadow-lg object-cover mb-5 md:mb-6"
      />

      <h1 className="text-xl md:text-2xl font-bold text-gray-800 text-center">{song.title}</h1>
      <p className="text-gray-500 mb-5 md:mb-6">{song.artist}</p>

      <div className="flex items-center gap-4 mb-6 md:mb-8">
  <button
    onClick={togglePlay}
    className="bg-vybe-pink text-white w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center shadow-md hover:opacity-90 transition"
  >
    {isThisSongPlaying ? (
      <Pause size={26} fill="white" />
    ) : (
      <Play size={26} fill="white" className="ml-1" />
    )}
  </button>

  <button
    onClick={handleToggleLike}
    className="w-14 h-14 md:w-16 md:h-16 rounded-full border-2 border-gray-200 flex items-center justify-center hover:border-vybe-pink transition flex-shrink-0"
  >
    <Heart
      size={24}
      className={liked ? 'text-vybe-pink' : 'text-gray-400'}
      fill={liked ? '#FF1F8E' : 'none'}
    />
  </button>

  <button
    onClick={openPlaylistModal}
    className="flex items-center gap-2 bg-white border border-gray-200 text-gray-600 px-4 py-3 rounded-full text-sm font-semibold hover:border-vybe-pink hover:text-vybe-pink transition"
  >
    <ListPlus size={18} /> Add to Playlist
  </button>
</div>


      {showPlaylistModal && (
        <div
          onClick={() => setShowPlaylistModal(false)}
          className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center px-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl p-6 w-full max-w-sm max-h-[70vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold text-gray-800">Add to Playlist</h2>
              <button
                onClick={() => setShowPlaylistModal(false)}
                className="text-gray-400 hover:text-vybe-pink"
              >
                <X size={20} />
              </button>
            </div>

            {playlists.length === 0 ? (
              <div className="text-center py-6">
                <p className="text-gray-400 text-sm mb-4">
                  You don't have any playlists yet.
                </p>
                <button
                  onClick={() => navigate('/playlists')}
                  className="bg-vybe-pink text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:opacity-90 transition"
                >
                  Create a Playlist
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                {playlists.map((pl) => (
                  <button
                    key={pl._id}
                    onClick={() => handleAddToPlaylist(pl._id)}
                    className="flex items-center gap-3 w-full p-2.5 rounded-xl hover:bg-pink-50 transition text-left"
                  >
                    <img
                      src={pl.coverUrl}
                      alt={pl.name}
                      className="w-10 h-10 rounded-lg object-cover flex-shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-gray-800 text-sm truncate">{pl.name}</p>
                      <p className="text-gray-400 text-xs">{pl.songs.length} songs</p>
                    </div>
                    {addedTo === pl._id && (
                      <Check size={18} className="text-green-500 flex-shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default NowPlaying