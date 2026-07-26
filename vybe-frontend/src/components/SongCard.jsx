function SongCard({ song, onClick }) {
  return (
    <div
      onClick={() => onClick(song)}
      className="bg-white rounded-xl md:rounded-2xl p-2 md:p-3 shadow-sm hover:shadow-md transition cursor-pointer w-full"
    >
      <img
        src={song.coverUrl}
        alt={song.title}
        className="w-full aspect-square object-cover rounded-lg md:rounded-xl mb-2"
      />
      <h3 className="font-semibold text-gray-800 text-xs md:text-sm truncate">
        {song.title}
      </h3>
      <p className="text-gray-500 text-[10px] md:text-xs truncate">{song.artist}</p>
    </div>
  )
}

export default SongCard