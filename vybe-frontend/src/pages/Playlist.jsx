import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getUserPlaylists, createPlaylist } from '../services/api'
import { Plus, ListMusic, X } from 'lucide-react'

function Playlists() {
  const [playlists, setPlaylists] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [newName, setNewName] = useState('')
  const [newCover, setNewCover] = useState('')
  const [isPublic, setIsPublic] = useState(true)
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('vybeUser'))

  const fetchPlaylists = async () => {
    try {
      const { data } = await getUserPlaylists(user._id)
      setPlaylists(data)
    } catch (error) {
      console.error('Error fetching playlists:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (user) fetchPlaylists()
  }, [])

  const handleCreate = async (e) => {
    e.preventDefault()
    if (!newName.trim()) return

    try {
      await createPlaylist({
        name: newName,
        coverUrl: newCover || `https://picsum.photos/seed/${newName}/400/400`,
        owner: user._id,
        isPublic,
      })
      setNewName('')
      setNewCover('')
      setShowModal(false)
      fetchPlaylists()
    } catch (error) {
      console.error('Error creating playlist:', error)
    }
  }

  return (
    <div className="px-4 md:px-8 pt-2 pb-10 min-w-0 max-w-full overflow-x-hidden">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl md:text-2xl font-bold text-gray-800">Your Playlists</h1>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-1.5 bg-vybe-pink text-white text-sm font-semibold px-4 py-2 rounded-full hover:opacity-90 transition"
        >
          <Plus size={16} /> New Playlist
        </button>
      </div>

      {loading ? (
        <p className="text-gray-400">Loading playlists...</p>
      ) : playlists.length === 0 ? (
        <div className="text-center py-16">
          <ListMusic size={40} className="text-gray-300 mx-auto mb-3" />
          <p className="text-gray-400 mb-4">You haven't created any playlists yet.</p>
          <button
            onClick={() => setShowModal(true)}
            className="bg-vybe-pink text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:opacity-90 transition cursor-pointer"
          >
            Create Your First Playlist
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {playlists.map((pl) => (
            <div
              key={pl._id}
              onClick={() => navigate(`/playlist/${pl._id}`)}
              className="bg-white rounded-2xl p-3 md:p-4 cursor-pointer hover:shadow-md transition"
            >
              <img
                src={pl.coverUrl}
                alt={pl.name}
                className="w-full aspect-square object-cover rounded-xl mb-2 md:mb-3"
              />
              <p className="font-semibold text-gray-800 text-sm truncate">{pl.name}</p>
              <p className="text-gray-400 text-xs truncate">{pl.songs.length} songs</p>
            </div>
          ))}
        </div>
      )}

      {/* Create Playlist Modal */}
      {showModal && (
        <div
          onClick={() => setShowModal(false)}
          className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center px-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl p-6 w-full max-w-sm relative"
          >
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-vybe-pink"
            >
              <X size={20} />
            </button>

            <h2 className="text-lg font-bold text-gray-800 mb-5">Create Playlist</h2>

            <form onSubmit={handleCreate} className="space-y-4">
              <input
                type="text"
                placeholder="Playlist name"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-vybe-pink text-sm"
              />
              <input
                type="text"
                placeholder="Cover image URL (optional)"
                value={newCover}
                onChange={(e) => setNewCover(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-vybe-pink text-sm"
              />

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPublic(true)}
                  className={`flex-1 py-2 rounded-xl text-sm font-semibold cursor-pointer transition ${
                    isPublic ? 'bg-vybe-pink text-white' : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  Public
                </button>
                <button
                  type="button"
                  onClick={() => setIsPublic(false)}
                  className={`flex-1 py-2 rounded-xl text-sm font-semibold cursor-pointer  transition ${
                    !isPublic ? 'bg-vybe-pink text-white' : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  Private
                </button>
              </div>

              <button
                type="submit"
                className="w-full bg-vybe-pink text-white font-semibold py-3 rounded-xl hover:opacity-90 transition cursor-pointer"
              >
                Create
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Playlists