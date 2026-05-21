import { useState, useEffect } from 'react'
import { getSongs, addSongToPlaylist, getPlaylists } from '../services/api'
import { usePlayer } from '../context/PlayerContext'
import NowPlaying from '../components/NowPlaying'
import './Library.css'

const fmtDur = (s) => {
  if (!s) return '—'
  return `${Math.floor(s / 60)}:${Math.floor(s % 60).toString().padStart(2, '0')}`
}

export default function LibraryPage() {
  const [songs, setSongs] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [playlists, setPlaylists] = useState([])
  const [addingTo, setAddingTo] = useState(null)
  const [nowPlayingOpen, setNowPlayingOpen] = useState(false)
  const { play, currentSong, isPlaying } = usePlayer()

  useEffect(() => {
    setLoading(true)
    getSongs({ search }).then(({ data }) => {
      setSongs(data.results || data)
      setLoading(false)
    })
  }, [search])

  useEffect(() => {
    getPlaylists().then(({ data }) => setPlaylists(data.results || data))
  }, [])

  const handleAdd = async (playlistId, songId) => {
    try {
      await addSongToPlaylist(playlistId, songId)
      setAddingTo(null)
      alert('Added to playlist!')
    } catch { alert('Could not add — song may already be in playlist.') }
  }

  const handleSongClick = (song) => {
    play(song, songs)
    setNowPlayingOpen(true)
  }

  return (
    <div className="library fade-in">
      <div className="library-header">
        <div>
          <h1>Library</h1>
          <p>{songs.length} songs available</p>
        </div>
        <input
          className="search-input"
          placeholder="Search songs, artists..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {loading ? (
        <div className="loading-state"><div className="loading-spinner" /> Loading songs...</div>
      ) : songs.length === 0 ? (
        <div className="empty-state"><div className="empty-icon">♪</div><p>No songs found.</p></div>
      ) : (
        <div className="song-list">
          {/* Header */}
          <div className="song-list-header">
            <span style={{textAlign:'center'}}>#</span>
            <span>Title</span>
            <span>Artist</span>
            <span>Album</span>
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
                <span className="song-col">{song.album || '—'}</span>
                <span className="song-dur">{fmtDur(song.duration)}</span>

                <div className="song-actions">
                  <button className="action-btn" onClick={() => handleSongClick(song)}>▶</button>
                  <div className="add-wrap">
                    <button className="action-btn" onClick={() => setAddingTo(addingTo === song.id ? null : song.id)}>+</button>
                    {addingTo === song.id && (
                      <div className="pl-dropdown">
                        {playlists.length === 0
                          ? <div className="dropdown-empty">No playlists yet</div>
                          : playlists.map(pl => (
                            <button key={pl.id} onClick={() => handleAdd(pl.id, song.id)}>{pl.name}</button>
                          ))}
                      </div>
                    )}
                  </div>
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