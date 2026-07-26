import { Play } from 'lucide-react'

function SongRow({ song, onClick }) {
  return (
    <div
      onClick={() => onClick(song)}
      className="flex items-center gap-2 md:gap-3 bg-white rounded-xl p-2 pr-3 md:pr-4 cursor-pointer hover:shadow-sm transition flex-shrink-0 w-44 sm:w-52 md:w-56"
    >
      <img
        src={song.coverUrl}
        alt={song.title}
        className="w-10 h-10 md:w-12 md:h-12 rounded-lg object-cover flex-shrink-0"
      />
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-gray-800 text-xs md:text-sm truncate">{song.title}</p>
        <p className="text-gray-400 text-[10px] md:text-xs truncate">{song.artist}</p>
      </div>
      <button className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center text-vybe-pink flex-shrink-0">
        <Play size={14} className="md:hidden" fill="currentColor" />
        <Play size={16} className="hidden md:block" fill="currentColor" />
      </button>
    </div>
  )
}

export default SongRow