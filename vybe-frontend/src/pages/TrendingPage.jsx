import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getAllTrendingCategories } from '../services/api'
import { ArrowLeft } from 'lucide-react'

function TrendingPage() {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await getAllTrendingCategories()
        setCategories(data)
      } catch (error) {
        console.error('Error fetching trending categories:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchCategories()
  }, [])

  return (
    <div className="px-4 md:px-8 pt-2 pb-10 min-w-0 max-w-full overflow-x-hidden">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1 text-gray-500 hover:text-vybe-pink mb-4 text-sm cursor-pointer"
      >
        <ArrowLeft size={16} /> Back
      </button>

      <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">Trending Now</h1>

      {loading ? (
        <p className="text-gray-400">Loading...</p>
      ) : categories.length === 0 ? (
        <p className="text-gray-400">No trending categories found.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <div
              key={cat._id}
              onClick={() => navigate(`/trending/${cat._id}`)}
              className="bg-white rounded-2xl p-3 cursor-pointer hover:shadow-md transition"
            >
              <img
                src={cat.coverUrl}
                alt={cat.title}
                className="w-full aspect-square object-cover rounded-xl mb-2"
              />
              <p className="font-semibold text-gray-800 text-sm truncate">{cat.title}</p>
              <p className="text-gray-400 text-xs">{cat.songs.length} songs</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default TrendingPage