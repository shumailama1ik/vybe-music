const genreStyles = {
  Pop: { color: 'bg-pink-100 text-pink-700', icon: '⭐' },
  Rock: { color: 'bg-yellow-100 text-yellow-700', icon: '🎸' },
  'Lo-fi': { color: 'bg-purple-100 text-purple-700', icon: '🎧' },
  Bollywood: { color: 'bg-orange-100 text-orange-700', icon: '🎬' },
  'Hip-Hop': { color: 'bg-blue-100 text-blue-700', icon: '🧢' },
  EDM: { color: 'bg-blue-50 text-blue-500', icon: '📻' },
}

function GenreTile({ genre, count, onClick }) {
  const style = genreStyles[genre] || { color: 'bg-gray-100 text-gray-500', icon: '🎵' }

  return (
    <div
      onClick={() => onClick(genre)}
      className={`${style.color} rounded-xl md:rounded-2xl px-4 py-3 md:px-6 md:py-5 cursor-pointer hover:scale-105 transition flex items-center justify-between font-bold text-sm md:text-base`}
    >
      <div className="min-w-0">
        <p className="truncate">{genre}</p>
        {count !== undefined && (
          <p className="text-[10px] md:text-xs font-normal opacity-70">{count} songs</p>
        )}
      </div>
      <span className="text-base md:text-xl ml-2 flex-shrink-0">{style.icon}</span>
    </div>
  )
}

export default GenreTile