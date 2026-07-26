import { Play } from 'lucide-react'

function TrendingCard({ title, subtitle, image, gradient, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`relative rounded-xl md:rounded-2xl overflow-hidden cursor-pointer flex-shrink-0 w-32 h-36 sm:w-40 sm:h-44 md:w-44 md:h-48 group ${gradient}`}
    >
      {image && (
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover absolute inset-0"
        />
      )}
      <button className="absolute bottom-11 md:bottom-14 right-2 md:right-3 w-7 h-7 md:w-9 md:h-9 bg-vybe-pink text-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition">
        <Play size={13} className="md:hidden" fill="white" />
        <Play size={16} className="hidden md:block" fill="white" />
      </button>
      <div className="absolute bottom-0 left-0 right-0 bg-white px-2 md:px-3 py-1.5 md:py-2">
        <p className="font-bold text-gray-800 text-xs md:text-sm truncate">{title}</p>
        <p className="text-gray-400 text-[10px] md:text-xs truncate">{subtitle}</p>
      </div>
    </div>
  )
}

export default TrendingCard