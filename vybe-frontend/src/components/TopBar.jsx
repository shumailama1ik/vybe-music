import { useNavigate, useLocation } from 'react-router-dom'
import { Search, ChevronDown, Menu } from 'lucide-react'
import { useState, useEffect } from 'react'

function TopBar({ setSidebarOpen }) {
  const navigate = useNavigate()
  const location = useLocation()
  const user = JSON.parse(localStorage.getItem('vybeUser'))
  const [query, setQuery] = useState('')

  useEffect(() => {
    const params = new URLSearchParams(location.search)
    setQuery(params.get('q') || '')
  }, [location.search])

  const handleChange = (e) => {
    const value = e.target.value
    setQuery(value)
    navigate(`/search?q=${encodeURIComponent(value)}`)
  }

  return (
    <div className="flex items-center justify-between px-3 md:px-8 py-3 md:py-5 sticky top-0 bg-vybe-cream z-30 gap-2 w-full overflow-hidden">
      <div className="flex items-center gap-2 md:gap-3 flex-1 min-w-0">
        <button
          onClick={() => setSidebarOpen(true)}
          className="md:hidden text-gray-600 flex-shrink-0"
        >
          <Menu size={22} />
        </button>

        <div className="flex items-center gap-2 md:gap-3 bg-white border border-gray-200 rounded-full px-3 md:px-5 py-2 md:py-2.5 min-w-0 flex-1 sm:flex-none sm:w-72 md:w-[32rem] lg:w-[40rem] focus-within:ring-2 focus-within:ring-vybe-pink">
          <Search size={17} className="text-gray-400 flex-shrink-0" />
          <input
            type="text"
            value={query}
            onChange={handleChange}
            placeholder="Search for songs, artists, albums..."
            className="flex-1 outline-none text-xs md:text-sm text-gray-700 placeholder:text-gray-400 min-w-0 bg-transparent"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-5 flex-shrink-0">
        <div
          onClick={() => navigate('/profile')}
          className="flex items-center gap-2 cursor-pointer flex-shrink-0"
        >
          <img
            src="/profile-placeholder.png"
            alt="profile"
            className="w-8 h-8 md:w-9 md:h-9 rounded-full object-cover bg-pink-100 flex-shrink-0"
            onError={(e) => {
              e.target.style.display = 'none'
              e.target.nextSibling.style.display = 'flex'
            }}
          />
          <div className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-vybe-pink text-white items-center justify-center font-bold hidden text-sm flex-shrink-0">
            {user ? user.name[0].toUpperCase() : 'G'}
          </div>
          <span className="text-xs md:text-sm font-medium text-gray-700 hidden sm:inline truncate max-w-[100px]">
            {user ? user.name : 'Guest'}
          </span>
          <ChevronDown size={15} className="text-gray-400 hidden sm:inline flex-shrink-0" />
        </div>
      </div>
    </div>
  )
}

export default TopBar