import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getAllSongs } from '../services/api'
import { Mic2 } from 'lucide-react'
import { getArtistAvatar } from '../utils/artistAvatars'

const artistColors = [
  'bg-pink-100 text-vybe-pink',
  'bg-yellow-100 text-yellow-600',
  'bg-purple-100 text-purple-600',
  'bg-blue-100 text-blue-600',
  'bg-orange-100 text-orange-600',
  'bg-green-100 text-green-600',
]

function Artists() {
  const [songs, setSongs] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchSongs = async () => {
      try {
        const { data } = await getAllSongs()
        setSongs(data)
      } catch (error) {
        console.error('Error fetching songs:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchSongs()
  }, [])

  
  const artistsMap = {}
  songs.forEach((song) => {
    if (!artistsMap[song.artist]) {
      artistsMap[song.artist] = { name: song.artist, count: 0, coverUrl: song.coverUrl }
    }
    artistsMap[song.artist].count += 1
  })
  const artists = Object.values(artistsMap)

  return (
    <div className="px-4 md:px-8 pt-2 pb-10 min-w-0 max-w-full overflow-x-hidden">
      <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">Artists</h1>

      {loading ? (
        <p className="text-gray-400">Loading artists...</p>
      ) : artists.length === 0 ? (
        <p className="text-gray-400">No artists found.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-5">
          {artists.map((artist, idx) => (
            <div
              key={artist.name}
              onClick={() => navigate(`/artist/${encodeURIComponent(artist.name)}`)}
              className="flex flex-col items-center cursor-pointer group"
            >
              <div
                className={`w-full aspect-square rounded-full overflow-hidden mb-2 md:mb-3 flex items-center justify-center shadow-sm group-hover:shadow-md transition ${
                  artistColors[idx % artistColors.length]
                }`}
              >
                <img
  src={getArtistAvatar(artist.name)}
  alt={artist.name}
  className="w-full h-full object-cover"
/>
                <Mic2 size={28} className="hidden" />
              </div>
              <p className="font-semibold text-gray-800 text-xs md:text-sm text-center truncate w-full">
                {artist.name}
              </p>
              <p className="text-gray-400 text-[10px] md:text-xs">{artist.count} songs</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Artists