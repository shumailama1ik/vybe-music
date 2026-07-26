import { Routes, Route, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { login } from './services/api'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Home from './pages/Home'
import GenrePage from './pages/GenrePage'
import NowPlaying from './pages/NowPlaying'
import Search from './pages/Search'
import Library from './pages/Library'
import Playlists from './pages/Playlist'
import PlaylistDetail from './pages/PlaylistDetail'
import LikedSongs from './pages/LikedSongs'
import Artists from './pages/Artists'
import ArtistPage from './pages/ArtistPage'
import Albums from './pages/Albums'
import AlbumPage from './pages/AlbumPage'
import TrendingPage from './pages/TrendingPage'
import TrendingCategoryDetail from './pages/TrendingCategoryDetail'
import NewReleases from './pages/NewReleases'
import Profile from './pages/Profile'
import Sidebar from './components/Sidebar'
import TopBar from './components/TopBar'
import PlayerBar from './components/PlayerBar'

function App() {
  const location = useLocation()
  const hideLayout = ['/login', '/signup'].includes(location.pathname)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    const autoLogin = async () => {
      const existingUser = localStorage.getItem('vybeUser')
      if (!existingUser) {
        try {
          const { data } = await login({
            email: 'demo@vybe.com',
            password: 'vybedemo123',
          })
          localStorage.setItem('vybeUser', JSON.stringify(data))
          window.location.reload()
        } catch (error) {
          console.error('Auto-login failed:', error)
        }
      }
    }
    autoLogin()
  }, [])

  if (hideLayout) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    )
  }

  return (
    <div className="flex bg-vybe-cream min-h-screen w-full overflow-x-hidden">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="flex-1 md:ml-64 pb-24 min-w-0 max-w-full overflow-x-hidden">
        <TopBar setSidebarOpen={setSidebarOpen} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/library" element={<Library />} />
          <Route path="/playlists" element={<Playlists />} />
          <Route path="/playlist/:id" element={<PlaylistDetail />} />
          <Route path="/liked" element={<LikedSongs />} />
          <Route path="/artists" element={<Artists />} />
          <Route path="/artist/:artistName" element={<ArtistPage />} />
          <Route path="/albums" element={<Albums />} />
          <Route path="/album/:albumName" element={<AlbumPage />} />
          <Route path="/trending" element={<TrendingPage />} />
          <Route path="/trending/:id" element={<TrendingCategoryDetail />} />
          <Route path="/new-releases" element={<NewReleases />} />
          <Route path="/genre/:genreName" element={<GenrePage />} />
          <Route path="/song/:id" element={<NowPlaying />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </div>
      <PlayerBar />
    </div>
  )
}

export default App