import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

function SectionHeader({ title, viewAllPath }) {
  const navigate = useNavigate()

  return (
    <div className="flex items-center justify-between mb-3 md:mb-4">
      <h2 className="text-base md:text-lg font-bold text-gray-800 truncate">{title}</h2>
      <div className="flex items-center gap-2 md:gap-3 flex-shrink-0">
        {viewAllPath && (
          <button
            onClick={() => navigate(viewAllPath)}
            className="text-vybe-pink text-xs md:text-sm font-semibold hover:underline cursor-pointer"
          >
            View all
          </button>
        )}
        <div className="hidden sm:flex gap-1">
          <button className="w-6 h-6 md:w-7 md:h-7 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 cursor-pointer">
            <ChevronLeft size={13} className="text-gray-500" />
          </button>
          <button className="w-6 h-6 md:w-7 md:h-7 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 cursor-pointer">
            <ChevronRight size={13} className="text-gray-500" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default SectionHeader