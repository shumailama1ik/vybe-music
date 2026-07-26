import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { LogOut, User, Mail, Music2 } from 'lucide-react'

function Profile() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('vybeUser'))
  const [showConfirm, setShowConfirm] = useState(false)

  if (!user) {
    navigate('/login')
    return null
  }

  const handleLogout = () => {
    localStorage.removeItem('vybeUser')
    navigate('/login')
  }

  return (
    <div className="px-4 md:px-8 pt-2 pb-10 min-w-0 max-w-full overflow-x-hidden">
      <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">Profile</h1>

      <div className="bg-white rounded-3xl p-6 md:p-8 max-w-lg">
        {/* Avatar + Name */}
        <div className="flex flex-col items-center mb-6">
          <div className="w-24 h-24 md:w-28 md:h-28 rounded-full bg-vybe-pink text-white flex items-center justify-center text-3xl md:text-4xl font-bold shadow-md mb-4">
            {user.name[0].toUpperCase()}
          </div>
          <h2 className="text-xl font-bold text-gray-800">{user.name}</h2>
          <p className="text-gray-400 text-sm">{user.email}</p>
        </div>

        {/* Info Rows */}
        <div className="space-y-3 mb-6">
          <div className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3">
            <User size={18} className="text-vybe-pink flex-shrink-0" />
            <div className="min-w-0">
              <p className="text-xs text-gray-400">Name</p>
              <p className="text-sm font-medium text-gray-800 truncate">{user.name}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3">
            <Mail size={18} className="text-vybe-pink flex-shrink-0" />
            <div className="min-w-0">
              <p className="text-xs text-gray-400">Email</p>
              <p className="text-sm font-medium text-gray-800 truncate">{user.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3">
            <Music2 size={18} className="text-vybe-pink flex-shrink-0" />
            <div className="min-w-0">
              <p className="text-xs text-gray-400">Liked Songs</p>
              <p className="text-sm font-medium text-gray-800">
                {user.likedSongs?.length || 0} songs
              </p>
            </div>
          </div>
        </div>

        {/* Logout */}
        {!showConfirm ? (
          <button
            onClick={() => setShowConfirm(true)}
            className="flex items-center justify-center gap-2 w-full border border-red-200 text-red-500 font-semibold py-3 rounded-xl hover:bg-red-50 transition cursor-pointer"
          >
            <LogOut size={18} /> Logout
          </button>
        ) : (
          <div className="space-y-2">
            <p className="text-sm text-gray-500 text-center mb-2">
              Are you sure you want to logout?
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setShowConfirm(false)}
                className="flex-1 border border-gray-200 text-gray-600 font-semibold py-2.5 rounded-xl hover:bg-gray-50 transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleLogout}
                className="flex-1 bg-red-500 text-white font-semibold py-2.5 rounded-xl hover:opacity-90 transition cursor-pointer"
              >
                Yes, Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Profile