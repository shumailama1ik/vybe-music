import { useNavigate } from 'react-router-dom'
import { usePlayer } from '../context/PlayerContext'
import {
  Play,
  Pause,
  Heart,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Shuffle,
  Repeat,
  Maximize2,
} from 'lucide-react'
import { useState, useEffect } from 'react'

function PlayerBar() {
  const {
    currentSong,
    isPlaying,
    progress,
    volume,
    shuffle,
    repeat,
    togglePlay,
    seek,
    setVolume,
    nextSong,
    prevSong,
    toggleShuffle,
    toggleRepeat,
  } = usePlayer()
  const navigate = useNavigate()
  const [liked, setLiked] = useState(false)
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (currentSong) {
      requestAnimationFrame(() => setShow(true))
    } else {
      setShow(false)
    }
  }, [currentSong])

  if (!currentSong) return null

  const handleSeek = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const percent = ((e.clientX - rect.left) / rect.width) * 100
    seek(percent)
  }

  const handleVolumeChange = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const percent = ((e.clientX - rect.left) / rect.width) * 100
    setVolume(percent)
  }

  const formatTime = (percent, duration = currentSong.duration || 0) => {
    const seconds = Math.floor((percent / 100) * duration)
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
        show ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
      }`}
    >
      <div className="bg-white/95 backdrop-blur-md border-t border-pink-100 px-2 sm:px-4 md:px-6 py-2 md:py-3 shadow-[0_-4px_20px_rgba(255,31,142,0.1)] flex items-center gap-1.5 sm:gap-3 md:gap-4">
        {/* Song Info */}
        <div className="flex items-center gap-1.5 sm:gap-2 md:gap-3 min-w-0 w-20 sm:w-32 md:w-64 flex-shrink-0">
          <img
            src={currentSong.coverUrl}
            alt={currentSong.title}
            onClick={() => navigate(`/song/${currentSong._id}`)}
            className="w-9 h-9 sm:w-11 sm:h-11 md:w-16 md:h-16 rounded-lg md:rounded-xl object-cover cursor-pointer flex-shrink-0 shadow-md ring-2 ring-pink-100 hover:ring-vybe-pink transition"
          />
          <div className="min-w-0 block">
            <p className="font-bold text-gray-900 text-xs sm:text-sm md:text-base truncate">
              {currentSong.title}
            </p>
            <p className="text-gray-400 text-[10px] sm:text-xs md:text-sm truncate">
              {currentSong.artist}
            </p>
          </div>
          <button
            onClick={() => setLiked(!liked)}
            className="hidden md:flex items-center justify-center flex-shrink-0 ml-1"
          >
            <Heart
              size={17}
              className={liked ? 'text-vybe-pink' : 'text-gray-300'}
              fill={liked ? '#FF1F8E' : 'none'}
            />
          </button>
        </div>

        {/* Center Controls + Seek */}
        <div className="flex-1 flex flex-col items-center gap-1 md:gap-1.5 min-w-0">
          <div className="flex items-center gap-1.5 sm:gap-3 md:gap-5">
            <button
              onClick={toggleShuffle}
              className={`transition flex-shrink-0 ${
                shuffle ? 'text-vybe-pink' : 'text-gray-400 hover:text-vybe-pink'
              }`}
            >
              <Shuffle size={13} className="sm:hidden" />
              <Shuffle size={15} className="hidden sm:block md:hidden" />
              <Shuffle size={16} className="hidden md:block" />
            </button>

            <button
              onClick={prevSong}
              className="text-gray-400 hover:text-vybe-pink transition flex-shrink-0"
            >
              <SkipBack size={14} fill="currentColor" className="sm:hidden" />
              <SkipBack size={16} fill="currentColor" className="hidden sm:block md:hidden" />
              <SkipBack size={17} fill="currentColor" className="hidden md:block" />
            </button>

            {/* Play/Pause */}
            <button
              onClick={togglePlay}
              className="bg-vybe-pink text-white w-8 h-8 sm:w-9 sm:h-9 md:w-12 md:h-12 rounded-full flex items-center justify-center flex-shrink-0 hover:scale-110 active:scale-95 transition-all shadow-lg shadow-pink-300/60 ring-2 sm:ring-4 ring-pink-100"
            >
              {isPlaying ? (
                <Pause size={14} fill="white" className="sm:hidden" />
              ) : (
                <Play size={14} fill="white" className="sm:hidden ml-0.5" />
              )}
              {isPlaying ? (
                <Pause size={16} fill="white" className="hidden sm:block md:hidden" />
              ) : (
                <Play size={16} fill="white" className="hidden sm:block md:hidden ml-0.5" />
              )}
              {isPlaying ? (
                <Pause size={22} fill="white" className="hidden md:block" />
              ) : (
                <Play size={22} fill="white" className="hidden md:block ml-0.5" />
              )}
            </button>

            <button
              onClick={nextSong}
              className="text-gray-400 hover:text-vybe-pink transition flex-shrink-0"
            >
              <SkipForward size={14} fill="currentColor" className="sm:hidden" />
              <SkipForward size={16} fill="currentColor" className="hidden sm:block md:hidden" />
              <SkipForward size={17} fill="currentColor" className="hidden md:block" />
            </button>

            <button
              onClick={toggleRepeat}
              className={`transition flex-shrink-0 ${
                repeat ? 'text-vybe-pink' : 'text-gray-400 hover:text-vybe-pink'
              }`}
            >
              <Repeat size={13} className="sm:hidden" />
              <Repeat size={15} className="hidden sm:block md:hidden" />
              <Repeat size={16} className="hidden md:block" />
            </button>
          </div>

          {/* Seek Bar */}
          <div className="hidden sm:flex items-center gap-2 w-full max-w-md">
            <span className="hidden md:inline text-[10px] text-gray-400 w-8 text-right">
              {formatTime(progress)}
            </span>
            <div
              onClick={handleSeek}
              className="flex-1 h-1 md:h-1.5 bg-pink-50 rounded-full cursor-pointer group relative"
            >
              <div
                className="h-full bg-gradient-to-r from-vybe-pink to-vybe-yellow rounded-full transition-all relative"
                style={{ width: `${progress}%` }}
              >
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 md:w-3 md:h-3 bg-vybe-pink rounded-full opacity-0 group-hover:opacity-100 transition shadow-md" />
              </div>
            </div>
            <span className="hidden md:inline text-[10px] text-gray-400 w-8">
              {formatTime(100)}
            </span>
          </div>

          <div
            onClick={handleSeek}
            className="sm:hidden w-full h-1 bg-pink-50 rounded-full cursor-pointer relative"
          >
            <div
              className="h-full bg-gradient-to-r from-vybe-pink to-vybe-yellow rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Volume */}
        <div className="flex items-center gap-1.5 md:gap-2 w-14 sm:w-20 md:w-28 flex-shrink-0">
          <button onClick={() => setVolume(volume > 0 ? 0 : 70)} className="flex-shrink-0">
            {volume === 0 ? (
              <VolumeX size={15} className="text-gray-400 md:w-[17px] md:h-[17px]" />
            ) : (
              <Volume2 size={15} className="text-gray-400 md:w-[17px] md:h-[17px]" />
            )}
          </button>
          <div
            onClick={handleVolumeChange}
            className="flex-1 h-1 md:h-1.5 bg-gray-100 rounded-full cursor-pointer relative group"
          >
            <div
              className="h-full bg-vybe-pink rounded-full relative"
              style={{ width: `${volume}%` }}
            >
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 md:w-2.5 md:h-2.5 bg-vybe-pink rounded-full opacity-0 group-hover:opacity-100 transition" />
            </div>
          </div>
        </div>

        <button
          onClick={() => navigate(`/song/${currentSong._id}`)}
          className="hidden lg:flex text-gray-400 hover:text-vybe-pink transition flex-shrink-0"
        >
          <Maximize2 size={16} />
        </button>
      </div>
    </div>
  )
}

export default PlayerBar