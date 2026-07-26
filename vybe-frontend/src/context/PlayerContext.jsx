import { createContext, useContext, useState, useRef, useEffect } from 'react'

const PlayerContext = createContext()

const RECENTLY_PLAYED_KEY = 'vybeRecentlyPlayed'
const MAX_RECENT = 15

export function PlayerProvider({ children }) {
  const [currentSong, setCurrentSong] = useState(null)
  const [queue, setQueue] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [volume, setVolumeState] = useState(70)
  const [shuffle, setShuffle] = useState(false)
  const [repeat, setRepeat] = useState(false)
  const audioRef = useRef(new Audio())

  // Recently played ko localStorage mein save karo
  const addToRecentlyPlayed = (song) => {
    try {
      const stored = JSON.parse(localStorage.getItem(RECENTLY_PLAYED_KEY)) || []
      // Agar ye song already list mein hai, use hata do (taake dobara top pe aaye)
      const filtered = stored.filter((s) => s._id !== song._id)
      const updated = [song, ...filtered].slice(0, MAX_RECENT)
      localStorage.setItem(RECENTLY_PLAYED_KEY, JSON.stringify(updated))
    } catch (error) {
      console.error('Error saving recently played:', error)
    }
  }

  const playSong = (song, songList = null) => {
    if (currentSong?._id === song._id && !songList) {
      togglePlay()
      return
    }

    const list = songList && songList.length ? songList : [song]
    const idx = list.findIndex((s) => s._id === song._id)

    setQueue(list)
    setCurrentIndex(idx === -1 ? 0 : idx)
    audioRef.current.src = song.audioUrl
    audioRef.current.volume = volume / 100
    audioRef.current.play()
    setCurrentSong(song)
    setIsPlaying(true)
    addToRecentlyPlayed(song)
  }

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause()
    } else {
      audioRef.current.play()
    }
    setIsPlaying(!isPlaying)
  }

  const playAtIndex = (index) => {
    if (queue.length === 0) return
    const nextSong = queue[index]
    if (!nextSong) return
    setCurrentIndex(index)
    audioRef.current.src = nextSong.audioUrl
    audioRef.current.volume = volume / 100
    audioRef.current.play()
    setCurrentSong(nextSong)
    setIsPlaying(true)
    addToRecentlyPlayed(nextSong)
  }

  const nextSong = () => {
    if (queue.length === 0) return
    if (shuffle) {
      let randomIndex = Math.floor(Math.random() * queue.length)
      if (queue.length > 1 && randomIndex === currentIndex) {
        randomIndex = (randomIndex + 1) % queue.length
      }
      playAtIndex(randomIndex)
    } else {
      const next = (currentIndex + 1) % queue.length
      playAtIndex(next)
    }
  }

  const prevSong = () => {
    if (queue.length === 0) return
    const prev = (currentIndex - 1 + queue.length) % queue.length
    playAtIndex(prev)
  }

  const toggleShuffle = () => setShuffle((prev) => !prev)
  const toggleRepeat = () => setRepeat((prev) => !prev)

  const setVolume = (value) => {
    const clamped = Math.max(0, Math.min(100, value))
    audioRef.current.volume = clamped / 100
    setVolumeState(clamped)
  }

  useEffect(() => {
    const audio = audioRef.current

    const updateProgress = () => {
      setProgress((audio.currentTime / audio.duration) * 100 || 0)
    }

    const handleEnded = () => {
      if (repeat) {
        audio.currentTime = 0
        audio.play()
      } else {
        nextSong()
      }
    }

    audio.addEventListener('timeupdate', updateProgress)
    audio.addEventListener('ended', handleEnded)

    return () => {
      audio.removeEventListener('timeupdate', updateProgress)
      audio.removeEventListener('ended', handleEnded)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [repeat, queue, currentIndex, shuffle])

  const seek = (percent) => {
    const audio = audioRef.current
    audio.currentTime = (percent / 100) * audio.duration
  }

  const getRecentlyPlayed = () => {
    try {
      return JSON.parse(localStorage.getItem(RECENTLY_PLAYED_KEY)) || []
    } catch {
      return []
    }
  }

  return (
    <PlayerContext.Provider
      value={{
        currentSong,
        isPlaying,
        progress,
        volume,
        shuffle,
        repeat,
        playSong,
        togglePlay,
        seek,
        setVolume,
        nextSong,
        prevSong,
        toggleShuffle,
        toggleRepeat,
        getRecentlyPlayed,
      }}
    >
      {children}
    </PlayerContext.Provider>
  )
}

export const usePlayer = () => useContext(PlayerContext)