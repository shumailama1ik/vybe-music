import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getTrendingCategoryById } from '../services/api'
import { usePlayer } from '../context/PlayerContext'
import { ArrowLeft, Play } from 'lucide-react'

function TrendingCategoryDetail() {
  const { id } = useParams()
  const [category, setCategory] = useState(null)
  const [loading, setLoading] = useState(true)
  const { playSong } = usePlayer()
  const navigate = useNavigate()

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const { data } = await getTrendingCategoryById(id)
        setCategory(data)
      } catch (error) {
        console.error('Error fetching category:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchCategory()
  }, [id])

  const handleSongClick = (song) => {
    playSong(song, category.songs)
  }

  if (loading) {
    return <p className="text-gray-400 px-4 md:px-8 pt-4">Loading...</p>
  }

  if (!category) {
    return <p className="text-gray-400 px-4 md:px-8 pt-4">Category not found.</p>
  }

  return (
    <div className="px-4 md:px-8 pt-2 pb-10 min-w-0 max-w-full overflow-x-hidden">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1 text-gray-500 hover:text-vybe-pink mb-4 text-sm cursor-pointer"
      >
        <ArrowLeft size={16} /> Back
      </button>

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4 md:gap-6 mb-8">
        <img
          src={category.coverUrl}
          alt={category.title}
          className="w-32 h-32 md:w-48 md:h-48 rounded-2xl object-cover shadow-md flex-shrink-0"
        />
        <div>
          <p className="text-xs text-gray-400 font-semibold uppercase mb-1">Trending</p>
          <h1 className="text-2xl md:text-4xl font-bold text-gray-800 mb-2">{category.title}</h1>
          <p className="text-gray-400 text-sm">{category.songs.length} songs</p>
        </div>
      </div>

      {/* Songs List */}
      {category.songs.length === 0 ? (
        <p className="text-gray-400">No songs in this category yet.</p>
      ) : (
        <div className="space-y-2">
          {category.songs.map((song, idx) => (
            <div
              key={song._id}
              onClick={() => handleSongClick(song)}
              className="flex items-center gap-3 md:gap-4 bg-white rounded-xl p-2 md:p-3 hover:shadow-sm transition cursor-pointer"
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
              <button className="text-vybe-pink p-2 flex-shrink-0">
                <Play size={16} fill="currentColor" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default TrendingCategoryDetail