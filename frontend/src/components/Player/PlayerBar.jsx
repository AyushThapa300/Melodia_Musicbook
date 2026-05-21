import { usePlayer } from '../../context/PlayerContext'
import Visualizer from '../Visualizer/Visualizer'
import './PlayerBar.css'

const fmt = (s) => {
  if (!s || isNaN(s)) return '0:00'
  const m = Math.floor(s / 60)
  const sec = Math.floor(s % 60).toString().padStart(2, '0')
  return `${m}:${sec}`
}

export default function PlayerBar() {
  const {
    currentSong, isPlaying, progress, duration,
    volume, shuffle, repeat,
    togglePlay, handleNext, handlePrev,
    seek, setVolume, setShuffle, setRepeat
  } = usePlayer()

  const cycleRepeat = () => setRepeat(r => r === 'none' ? 'all' : r === 'all' ? 'one' : 'none')
  const pct = duration ? (progress / duration) * 100 : 0

  return (
    <div className="player-bar">
      <div className="player-song-info">
        <div className={`player-cover ${isPlaying ? 'active' : ''}`}>
          {currentSong?.cover_url
            ? <img src={currentSong.cover_url} alt="cover" />
            : <span>♪</span>}
        </div>
        <div className="player-meta">
          <div className="player-title">{currentSong?.title || 'No song playing'}</div>
          <div className="player-artist">{currentSong?.artist || '—'}</div>
        </div>
      </div>

      <div className="player-center">
        <div className="player-controls">
          <button className={`ctrl-btn ${shuffle ? 'active' : ''}`} onClick={() => setShuffle(s => !s)} title="Shuffle">⇄</button>
          <button className="ctrl-btn" onClick={handlePrev} disabled={!currentSong}>⏮</button>
          <button className="ctrl-btn play-btn" onClick={togglePlay} disabled={!currentSong}>
            {isPlaying ? '⏸' : '▶'}
          </button>
          <button className="ctrl-btn" onClick={handleNext} disabled={!currentSong}>⏭</button>
          <button className={`ctrl-btn ${repeat !== 'none' ? 'active' : ''}`} onClick={cycleRepeat} title={`Repeat: ${repeat}`}>
            {repeat === 'one' ? '🔂' : '🔁'}
          </button>
        </div>
        <div className="player-progress">
          <span className="time">{fmt(progress)}</span>
          <div className="progress-track" onClick={(e) => {
            if (!duration) return
            const rect = e.currentTarget.getBoundingClientRect()
            const ratio = (e.clientX - rect.left) / rect.width
            seek(ratio * duration)
          }}>
            <div className="progress-fill" style={{ width: `${pct}%` }} />
            <div className="progress-thumb" style={{ left: `${pct}%` }} />
          </div>
          <span className="time">{fmt(duration)}</span>
        </div>
      </div>

      <div className="player-right">
        <Visualizer />
        <div className="volume-control">
          <span className="vol-icon">{volume === 0 ? '🔇' : volume < 0.5 ? '🔉' : '🔊'}</span>
          <input
            type="range" className="volume-bar"
            min={0} max={1} step={0.01} value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
          />
        </div>
      </div>
    </div>
  )
}
