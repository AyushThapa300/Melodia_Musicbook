import { useState, useEffect } from 'react'
import { getPlaylists, createPlaylist, deletePlaylist, getPlaylist } from '../services/api'
import { usePlayer } from '../context/PlayerContext'
import './PlaylistsPage.css'

const fmtDur = (s) => { if (!s) return '0:00'; return `${Math.floor(s/60)}:${Math.floor(s%60).toString().padStart(2,'0')}` }

export default function PlaylistsPage() {
  const [playlists, setPlaylists] = useState([])
  const [selected, setSelected] = useState(null)
  const [newName, setNewName] = useState('')
  const [creating, setCreating] = useState(false)
  const { play } = usePlayer()

  useEffect(() => { fetchPlaylists() }, [])

  const fetchPlaylists = () => getPlaylists().then(({ data }) => setPlaylists(data.results || data))

  const openPlaylist = async (id) => { const { data } = await getPlaylist(id); setSelected(data) }

  const handleCreate = async (e) => {
    e.preventDefault()
    if (!newName.trim()) return
    await createPlaylist({ name: newName })
    setNewName(''); setCreating(false); fetchPlaylists()
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this playlist?')) return
    await deletePlaylist(id)
    if (selected?.id === id) setSelected(null)
    fetchPlaylists()
  }

  const playAll = () => {
    if (!selected?.songs?.length) return
    const songs = selected.songs.map(ps => ps.song)
    play(songs[0], songs)
  }

  return (
    <div className="playlists-page fade-in">
      {!selected ? (
        <>
          <div className="playlists-header">
            <div><h1>Playlists</h1><p>{playlists.length} playlists</p></div>
            <button className="create-btn" onClick={() => setCreating(true)}>+ New Playlist</button>
          </div>
          {creating && (
            <form className="create-form" onSubmit={handleCreate}>
              <input autoFocus placeholder="Playlist name..." value={newName} onChange={e => setNewName(e.target.value)} />
              <button type="submit">Create</button>
              <button type="button" onClick={() => setCreating(false)}>Cancel</button>
            </form>
          )}
          <div className="playlists-grid">
            {playlists.map(pl => (
              <div key={pl.id} className="playlist-card" onClick={() => openPlaylist(pl.id)}>
                <div className="playlist-card-cover">{pl.cover_url ? <img src={pl.cover_url} alt="" /> : <span>▤</span>}</div>
                <div className="playlist-card-info">
                  <div className="playlist-card-name">{pl.name}</div>
                  <div className="playlist-card-meta">{pl.song_count} songs</div>
                </div>
                <button className="playlist-delete-btn" onClick={e => { e.stopPropagation(); handleDelete(pl.id) }}>✕</button>
              </div>
            ))}
          </div>
          {playlists.length === 0 && !creating && <div className="empty-state"><div className="empty-icon">▤</div><p>No playlists yet. Create one!</p></div>}
        </>
      ) : (
        <div className="playlist-detail">
          <button className="back-btn" onClick={() => setSelected(null)}>← Back</button>
          <div className="playlist-detail-header">
            <div className="playlist-detail-cover">{selected.cover_url ? <img src={selected.cover_url} alt="" /> : <span>▤</span>}</div>
            <div>
              <div className="playlist-detail-tag">Playlist</div>
              <h1>{selected.name}</h1>
              <p>{selected.song_count} songs · {fmtDur(selected.total_duration)} total</p>
              <button className="play-all-btn" onClick={playAll}>▶ Play All</button>
            </div>
          </div>
          <div className="song-list">
            {(!selected.songs || selected.songs.length === 0) && <div className="empty-state"><p>No songs in this playlist yet.</p></div>}
            {selected.songs?.map((ps, i) => (
              <div key={ps.id} className="song-row" onDoubleClick={() => { const songs = selected.songs.map(s => s.song); play(ps.song, songs) }}>
                <span className="song-index">{i + 1}</span>
                <div className="song-title-cell">
                  <div className="song-cover-sm">{ps.song.cover_url ? <img src={ps.song.cover_url} alt="" /> : <span>♪</span>}</div>
                  <span>{ps.song.title}</span>
                </div>
                <span className="song-col">{ps.song.artist || '—'}</span>
                <span className="song-dur">{fmtDur(ps.song.duration)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
