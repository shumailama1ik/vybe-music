import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getAllSongs } from '../services/api'

function Albums() {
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

 
  const albumsMap = {}
  songs.forEach((song) => {
    if (!albumsMap[song.album]) {
      albumsMap[song.album] = {
        name: song.album,
        count: 0,
        coverUrl: song.coverUrl,
        artist: song.artist,
      }
    }
    albumsMap[song.album].count += 1
  })
  const albums = Object.values(albumsMap)

  return (
    <div className="px-4 md:px-8 pt-2 pb-10 min-w-0 max-w-full overflow-x-hidden">
      <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">Albums</h1>

      {loading ? (
        <p className="text-gray-400">Loading albums...</p>
      ) : albums.length === 0 ? (
        <p className="text-gray-400">No albums found.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {albums.map((album) => (
            <div
              key={album.name}
              onClick={() => navigate(`/album/${encodeURIComponent(album.name)}`)}
              className="bg-white rounded-2xl p-3 cursor-pointer hover:shadow-md transition"
            >
              <img
                src={album.coverUrl}
                alt={album.name}
                className="w-full aspect-square object-cover rounded-xl mb-2"
              />
              <p className="font-semibold text-gray-800 text-sm truncate">{album.name}</p>
              <p className="text-gray-400 text-xs truncate">
                {album.artist} · {album.count} songs
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Albums