import { usePlayer } from '../context/PlayerContext'
import './NowPlaying.css'

const fmt = (s) => {
  if (!s || isNaN(s)) return '0:00'
  return `${Math.floor(s / 60)}:${Math.floor(s % 60).toString().padStart(2, '0')}`
}

export default function NowPlaying({ onClose, songs = [] }) {
  const {
    currentSong, isPlaying, progress, duration,
    volume, shuffle, repeat,
    togglePlay, handleNext, handlePrev,
    seek, setVolume, setShuffle, setRepeat
  } = usePlayer()

  const cycleRepeat = () => setRepeat(r => r === 'none' ? 'all' : r === 'all' ? 'one' : 'none')
  const pct = duration ? (progress / duration) * 100 : 0

  if (!currentSong) return null

  return (
    <div className="np-overlay" onClick={onClose}>
      <div className="np-box" onClick={e => e.stopPropagation()}>

        <button className="np-close" onClick={onClose}>✕</button>

        <div className="np-cover-wrap">
          {currentSong.cover_url
            ? <img src={currentSong.cover_url} alt="" className="np-blur-bg" />
            : null}
          <div className="np-blur-overlay" />
          <div className={`np-art ${isPlaying ? 'np-art-active' : ''}`}>
            {currentSong.cover_url
              ? <img src={currentSong.cover_url} alt={currentSong.title} />
              : <span>♪</span>}
          </div>
        </div>

        <div className="np-body">
          <div className="np-tag">Now Playing</div>
          <div className="np-title">{currentSong.title}</div>
          <div className="np-artist">{currentSong.artist || 'Unknown Artist'}</div>

          <div className="np-progress-track" onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect()
            seek(((e.clientX - rect.left) / rect.width) * duration)
          }}>
            <div className="np-progress-fill" style={{ width: `${pct}%` }} />
          </div>
          <div className="np-times">
            <span>{fmt(progress)}</span>
            <span>{fmt(duration)}</span>
          </div>

          <div className="np-controls">
            <button className={`np-sm ${shuffle ? 'np-active' : ''}`} onClick={() => setShuffle(s => !s)}>⇄</button>
            <button className="np-btn" onClick={handlePrev}>⏮</button>
            <button className="np-play" onClick={togglePlay}>{isPlaying ? '⏸' : '▶'}</button>
            <button className="np-btn" onClick={handleNext}>⏭</button>
            <button className={`np-sm ${repeat !== 'none' ? 'np-active' : ''}`} onClick={cycleRepeat}>
              {repeat === 'one' ? '🔂' : '🔁'}
            </button>
          </div>

          <div className="np-vol">
            <span>🔊</span>
            <input type="range" min={0} max={1} step={0.01} value={volume}
              onChange={e => setVolume(Number(e.target.value))} className="np-vol-bar" />
          </div>
        </div>

      </div>
    </div>
  )
}