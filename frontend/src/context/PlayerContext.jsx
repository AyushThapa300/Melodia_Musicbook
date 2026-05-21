import { createContext, useContext, useState, useRef, useEffect, useCallback } from 'react'
import { playSong } from '../services/api'

const PlayerContext = createContext(null)

export function PlayerProvider({ children }) {
  const [currentSong, setCurrentSong] = useState(null)
  const [queue, setQueue] = useState([])
  const [queueIndex, setQueueIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.8)
  const [shuffle, setShuffle] = useState(false)
  const [repeat, setRepeat] = useState('none')

  // Single audio element — never recreated
  const audioRef = useRef(null)
  if (!audioRef.current) {
    audioRef.current = new Audio()
    audioRef.current.volume = 0.8
  }

  const queueRef = useRef(queue)
  const queueIndexRef = useRef(queueIndex)
  const shuffleRef = useRef(shuffle)
  const repeatRef = useRef(repeat)

  useEffect(() => { queueRef.current = queue }, [queue])
  useEffect(() => { queueIndexRef.current = queueIndex }, [queueIndex])
  useEffect(() => { shuffleRef.current = shuffle }, [shuffle])
  useEffect(() => { repeatRef.current = repeat }, [repeat])

  const playNext = useCallback(() => {
    const q = queueRef.current
    const idx = queueIndexRef.current
    const rep = repeatRef.current
    const shuf = shuffleRef.current

    if (rep === 'one') {
      audioRef.current.currentTime = 0
      audioRef.current.play()
      return
    }
    let nextIdx
    if (shuf) {
      nextIdx = Math.floor(Math.random() * q.length)
    } else {
      nextIdx = idx + 1
      if (nextIdx >= q.length) {
        if (rep === 'all') nextIdx = 0
        else { setIsPlaying(false); return }
      }
    }
    const nextSong = q[nextIdx]
    setQueueIndex(nextIdx)
    setCurrentSong(nextSong)
    audioRef.current.src = nextSong.audio_url
    audioRef.current.play()
    setIsPlaying(true)
    playSong(nextSong.id).catch(() => {})
  }, [])

  useEffect(() => {
    const audio = audioRef.current
    const onTimeUpdate = () => setProgress(audio.currentTime)
    const onDurationChange = () => setDuration(audio.duration || 0)
    const onEnded = () => playNext()
    const onPlay = () => setIsPlaying(true)
    const onPause = () => setIsPlaying(false)

    audio.addEventListener('timeupdate', onTimeUpdate)
    audio.addEventListener('durationchange', onDurationChange)
    audio.addEventListener('ended', onEnded)
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)

    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate)
      audio.removeEventListener('durationchange', onDurationChange)
      audio.removeEventListener('ended', onEnded)
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
    }
  }, [playNext])

  useEffect(() => {
    audioRef.current.volume = volume
  }, [volume])

  const play = (song, songList = []) => {
    const list = songList.length > 0 ? songList : [song]
    const idx = list.findIndex(s => s.id === song.id)
    setQueue(list)
    setQueueIndex(idx >= 0 ? idx : 0)
    setCurrentSong(song)
    audioRef.current.src = song.audio_url
    audioRef.current.play().catch(console.error)
    playSong(song.id).catch(() => {})
  }

  const togglePlay = () => {
    if (audioRef.current.paused) {
      audioRef.current.play().catch(console.error)
    } else {
      audioRef.current.pause()
    }
  }

  const handlePrev = () => {
    if (audioRef.current.currentTime > 3) {
      audioRef.current.currentTime = 0
      return
    }
    const q = queueRef.current
    let prevIdx = queueIndexRef.current - 1
    if (prevIdx < 0) prevIdx = q.length - 1
    const prevSong = q[prevIdx]
    setQueueIndex(prevIdx)
    setCurrentSong(prevSong)
    audioRef.current.src = prevSong.audio_url
    audioRef.current.play().catch(console.error)
    setIsPlaying(true)
  }

  const seek = (time) => {
    audioRef.current.currentTime = time
    setProgress(time)
  }

  return (
    <PlayerContext.Provider value={{
      currentSong, queue, isPlaying, progress, duration,
      volume, shuffle, repeat, audioRef,
      play, togglePlay, handleNext: playNext, handlePrev,
      seek, setVolume, setShuffle, setRepeat
    }}>
      {children}
    </PlayerContext.Provider>
  )
}

export const usePlayer = () => useContext(PlayerContext)
