function DailyMixCard({ title, icon: Icon, color, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`rounded-2xl p-4 md:p-5 cursor-pointer hover:scale-[1.02] transition flex-shrink-0 w-40 h-24 md:w-52 md:h-28 flex flex-col justify-between ${color}`}
    >
      <div className="w-7 h-7 md:w-9 md:h-9 bg-white/60 rounded-full flex items-center justify-center">
        <Icon size={16} className="md:hidden" />
        <Icon size={18} className="hidden md:block" />
      </div>
      <div>
        <p className="font-bold text-gray-800 text-xs md:text-sm truncate">{title}</p>
        <p className="text-gray-500 text-[10px] md:text-xs truncate">Based on your listening</p>
      </div>
    </div>
  )
}

export default DailyMixCard