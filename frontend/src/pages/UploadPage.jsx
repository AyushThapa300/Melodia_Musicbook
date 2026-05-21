import { useState } from 'react'
import { uploadSong } from '../services/api'
import './UploadPage.css'

export default function UploadPage() {
  const [form, setForm] = useState({ title: '', artist: '', album: '', genre: '', duration: '' })
  const [audioFile, setAudioFile] = useState(null)
  const [coverFile, setCoverFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    if (!audioFile) return setError('Please select an audio file.')
    setLoading(true); setError('')
    const fd = new FormData()
    Object.entries(form).forEach(([k, v]) => v && fd.append(k, v))
    fd.append('audio_file', audioFile)
    if (coverFile) fd.append('cover_image', coverFile)
    try {
      await uploadSong(fd)
      setSuccess(true)
      setForm({ title: '', artist: '', album: '', genre: '', duration: '' })
      setAudioFile(null); setCoverFile(null)
    } catch (err) {
      setError(err.response?.data ? Object.values(err.response.data).flat().join(' ') : 'Upload failed.')
    } finally { setLoading(false) }
  }

  return (
    <div className="upload-page fade-in">
      <h1>Upload Song</h1>
      <p className="upload-subtitle">Add music to your library</p>
      {success && (
        <div className="upload-success">
          ✓ Song uploaded successfully!
          <button onClick={() => setSuccess(false)}>Upload another</button>
        </div>
      )}
      <form className="upload-form" onSubmit={submit}>
        <div className="upload-files">
          <label className={`file-drop ${audioFile ? 'has-file' : ''}`}>
            <input type="file" accept="audio/*" onChange={e => setAudioFile(e.target.files[0])} hidden />
            <div className="file-drop-content">
              <div className="file-drop-icon">🎵</div>
              <div className="file-drop-label">{audioFile ? audioFile.name : 'Click to select audio file'}</div>
              <div className="file-drop-hint">MP3, WAV, FLAC supported</div>
            </div>
          </label>
          <label className={`file-drop cover-drop ${coverFile ? 'has-file' : ''}`}>
            <input type="file" accept="image/*" onChange={e => setCoverFile(e.target.files[0])} hidden />
            {coverFile
              ? <img src={URL.createObjectURL(coverFile)} alt="cover" className="cover-preview" />
              : <div className="file-drop-content">
                  <div className="file-drop-icon">🖼</div>
                  <div className="file-drop-label">Cover Image</div>
                  <div className="file-drop-hint">Optional</div>
                </div>}
          </label>
        </div>
        <div className="upload-fields">
          <div className="field-row">
            <div className="field"><label>Title *</label><input name="title" value={form.title} onChange={handle} placeholder="Song title" required /></div>
            <div className="field"><label>Artist</label><input name="artist" value={form.artist} onChange={handle} placeholder="Artist name" /></div>
          </div>
          <div className="field-row">
            <div className="field"><label>Album</label><input name="album" value={form.album} onChange={handle} placeholder="Album name" /></div>
            <div className="field"><label>Genre</label><input name="genre" value={form.genre} onChange={handle} placeholder="e.g. Pop, Rock, Jazz" /></div>
          </div>
          <div className="field"><label>Duration (seconds)</label><input name="duration" type="number" value={form.duration} onChange={handle} placeholder="e.g. 210" /></div>
        </div>
        {error && <div className="upload-error">{error}</div>}
        <button type="submit" className="upload-submit" disabled={loading}>{loading ? 'Uploading...' : 'Upload Song'}</button>
      </form>
    </div>
  )
}
