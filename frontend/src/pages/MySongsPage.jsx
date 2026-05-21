import { useState, useEffect } from 'react'
import { getMySongs, deleteSong } from '../services/api'
import { usePlayer } from '../context/PlayerContext'
import NowPlaying from '../components/NowPlaying'
import './Library.css'

const fmtDur = (s) => {
  if (!s) return '—'
  return `${Math.floor(s / 60)}:${Math.floor(s % 60).toString().padStart(2, '0')}`
}

export default function MySongsPage() {
  const [songs, setSongs] = useState([])
  const [loading, setLoading] = useState(true)
  const [nowPlayingOpen, setNowPlayingOpen] = useState(false)
  const { play, currentSong, isPlaying } = usePlayer()

  useEffect(() => {
    getMySongs().then(({ data }) => {
      setSongs(data.results || data)
      setLoading(false)
    })
  }, [])

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this song?')) return
    await deleteSong(id)
    setSongs(songs.filter(s => s.id !== id))
  }

  const handleSongClick = (song) => {
    play(song, songs)
    setNowPlayingOpen(true)
  }

  return (
    <div className="library fade-in">
      <div className="library-header">
        <div>
          <h1>My Songs</h1>
          <p>{songs.length} songs uploaded by you</p>
        </div>
      </div>

      {loading ? (
        <div className="loading-state"><div className="loading-spinner" /> Loading...</div>
      ) : songs.length === 0 ? (
        <div className="empty-state"><div className="empty-icon">♪</div><p>No songs uploaded yet.</p></div>
      ) : (
        <div className="song-list">
          {/* Header */}
          <div className="song-list-header">
            <span style={{textAlign:'center'}}>#</span>
            <span>Title</span>
            <span>Artist</span>
            <span>Plays</span>
            <span>⏱</span>
            <span></span>
          </div>

          {/* Rows */}
          {songs.map((song, i) => {
            const isActive = currentSong?.id === song.id
            return (
              <div key={song.id} className={`song-row ${isActive ? 'active' : ''}`}>

                <span className="song-index">
                  {isActive && isPlaying ? <span className="playing-icon">▶</span> : i + 1}
                </span>

                <div className="song-title-cell" onClick={() => handleSongClick(song)}>
                  <div className="song-cover-sm">
                    {song.cover_url ? <img src={song.cover_url} alt="" /> : <span>♪</span>}
                    <div className="cover-play-overlay">▶</div>
                  </div>
                  <div className="song-title-info">
                    <span className="song-name">{song.title}</span>
                    {isActive && <span className="now-playing-tag">Now Playing</span>}
                  </div>
                </div>

                <span className="song-col">{song.artist || '—'}</span>
                <span className="song-col">{song.play_count}</span>
                <span className="song-dur">{fmtDur(song.duration)}</span>

                <div className="song-actions">
                  <button className="action-btn" onClick={() => handleSongClick(song)}>▶</button>
                  <button className="action-btn" style={{color:'#ff6b6b'}} onClick={() => handleDelete(song.id)}>🗑</button>
                </div>

              </div>
            )
          })}
        </div>
      )}

      {nowPlayingOpen && <NowPlaying onClose={() => setNowPlayingOpen(false)} songs={songs} />}
    </div>
  )
}