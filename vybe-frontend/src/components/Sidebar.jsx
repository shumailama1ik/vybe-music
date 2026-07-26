import { useNavigate, useLocation } from 'react-router-dom'
import {
  Home,
  Search,
  Library,
  ListMusic,
  Heart,
  Mic2,
  Disc3,
  Plus,
  ChevronDown,
  X,
} from 'lucide-react'
import { useState, useEffect } from 'react'
import { getUserPlaylists, createPlaylist } from '../services/api'

function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const navigate = useNavigate()
  const location = useLocation()
  const [showAllPlaylists, setShowAllPlaylists] = useState(false)
  const [playlists, setPlaylists] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [newName, setNewName] = useState('')
  const user = JSON.parse(localStorage.getItem('vybeUser'))

  const menuItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Search, label: 'Search', path: '/search' },
    { icon: Library, label: 'Your Library', path: '/library' },
    { icon: ListMusic, label: 'Playlists', path: '/playlists' },
    { icon: Heart, label: 'Liked Songs', path: '/liked' },
    { icon: Mic2, label: 'Artists', path: '/artists' },
    { icon: Disc3, label: 'Albums', path: '/albums' },
  ]

  const fetchPlaylists = async () => {
    if (!user) return
    try {
      const { data } = await getUserPlaylists(user._id)
      setPlaylists(data)
    } catch (error) {
      console.error('Error fetching playlists:', error)
    }
  }

  useEffect(() => {
    fetchPlaylists()
  }, [])

  const visiblePlaylists = showAllPlaylists ? playlists : playlists.slice(0, 4)

  const handleNavigate = (path) => {
    navigate(path)
    setSidebarOpen(false)
  }

  const handleCreate = async (e) => {
    e.preventDefault()
    if (!newName.trim() || !user) return

    try {
      await createPlaylist({
        name: newName,
        coverUrl: `https://picsum.photos/seed/${newName}/400/400`,
        owner: user._id,
        isPublic: true,
      })
      setNewName('')
      setShowModal(false)
      fetchPlaylists()
    } catch (error) {
      console.error('Error creating playlist:', error)
    }
  }

  return (
    <>
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
        />
      )}

      <div
        className={`w-[75%] max-w-64 h-screen fixed left-0 top-0 bg-white border-r border-gray-100 flex flex-col overflow-y-auto z-50 transition-transform duration-300
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:w-64 md:max-w-none`}
      >
        <div className="flex items-center justify-between px-4 md:px-6 py-4 md:py-6">
          <div
            onClick={() => handleNavigate('/')}
            className="flex items-center cursor-pointer "
          >
            <img
              src="/vybe-logo.png"
              alt="VYBE"
               width={140}
            height={50}
            className="h-auto w-[90px] sm:w-[110px]"
              onError={(e) => (e.target.style.display = 'none')}
            />
           
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="md:hidden text-gray-400 hover:text-vybe-pink flex-shrink-0"
          >
            <X size={22} />
          </button>
        </div>

        <nav className="px-3 md:px-4 space-y-1">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path
            return (
              <div
                key={item.label}
                onClick={() => handleNavigate(item.path)}
                className={`flex items-center gap-3 px-3 md:px-4 py-2 md:py-2.5 rounded-xl cursor-pointer transition ${
                  isActive
                    ? 'bg-pink-50 text-vybe-pink font-semibold'
                    : 'text-gray-500 hover:bg-gray-50'
                }`}
              >
                <item.icon size={19} className="flex-shrink-0" />
                <span className="text-sm truncate">{item.label}</span>
              </div>
            )
          })}
        </nav>

        {/* Your Playlists */}
        <div className="px-4 md:px-6 mt-6 md:mt-8">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs md:text-sm font-semibold text-gray-400 uppercase tracking-wide">
              Your Playlists
            </h2>
            <button onClick={() => setShowModal(true)} className="flex-shrink-0">
              <Plus size={16} className="text-gray-400 cursor-pointer hover:text-vybe-pink" />
            </button>
          </div>

          {playlists.length === 0 ? (
            <p className="text-xs text-gray-400">No playlists yet.</p>
          ) : (
            <>
              <div className="space-y-3">
                {visiblePlaylists.map((pl) => (
                  <div
                    key={pl._id}
                    onClick={() => handleNavigate(`/playlist/${pl._id}`)}
                    className="flex items-center gap-3 cursor-pointer hover:opacity-80"
                  >
                    <img
                      src={pl.coverUrl}
                      alt={pl.name}
                      className="w-9 h-9 md:w-10 md:h-10 rounded-xl object-cover flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-gray-800 truncate">{pl.name}</p>
                      <p className="text-xs text-gray-400">{pl.songs.length} songs</p>
                    </div>
                  </div>
                ))}
              </div>

              {playlists.length > 4 && (
                <button
                  onClick={() => setShowAllPlaylists(!showAllPlaylists)}
                  className="flex items-center gap-1 text-sm text-gray-400 mt-4 hover:text-vybe-pink"
                >
                  {showAllPlaylists ? 'Show less' : 'Show more'}
                  <ChevronDown
                    size={14}
                    className={`transition-transform ${showAllPlaylists ? 'rotate-180' : ''}`}
                  />
                </button>
              )}
            </>
          )}
        </div>
      </div>

      {/* Create Playlist Modal */}
      {showModal && (
        <div
          onClick={() => setShowModal(false)}
          className="fixed inset-0 bg-black/40 z-[60] flex items-center justify-center px-4"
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
                autoFocus
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-vybe-pink text-sm"
              />
              <button
                type="submit"
                className="w-full bg-vybe-pink text-white font-semibold py-3 rounded-xl hover:opacity-90 transition"
              >
                Create
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  )
}

export default Sidebar