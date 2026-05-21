import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Auth.css'

export default function AuthPage() {
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ username: '', email: '', password: '', password2: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login, register } = useAuth()
  const navigate = useNavigate()

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      if (mode === 'login') {
        await login(form.email, form.password)
      } else {
        await register(form.username, form.email, form.password, form.password2)
      }
      navigate('/')
    } catch (err) {
      const data = err.response?.data
      setError(data ? Object.values(data).flat().join(' ') : 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-bg">
      <div className="auth-visual">
        <div className="auth-visual-content">
          <div className="auth-logo">M</div>
          <h1>Melodia</h1>
          <p>Your music. Your playlists.<br />Your vibe.</p>
          <div className="auth-bars">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="auth-bar" style={{ animationDelay: `${i * 0.1}s`, height: `${10 + Math.sin(i) * 8}px` }} />
            ))}
          </div>
        </div>
      </div>
      <div className="auth-form-side">
        <div className="auth-card fade-in">
          <div className="auth-tabs">
            <button className={mode === 'login' ? 'active' : ''} onClick={() => setMode('login')}>Sign In</button>
            <button className={mode === 'register' ? 'active' : ''} onClick={() => setMode('register')}>Sign Up</button>
          </div>
          <form onSubmit={submit}>
            {mode === 'register' && (
              <div className="field">
                <label>Username</label>
                <input name="username" value={form.username} onChange={handle} placeholder="cooluser123" required />
              </div>
            )}
            <div className="field">
              <label>Email</label>
              <input name="email" type="email" value={form.email} onChange={handle} placeholder="you@example.com" required />
            </div>
            <div className="field">
              <label>Password</label>
              <input name="password" type="password" value={form.password} onChange={handle} placeholder="••••••••" required />
            </div>
            {mode === 'register' && (
              <div className="field">
                <label>Confirm Password</label>
                <input name="password2" type="password" value={form.password2} onChange={handle} placeholder="••••••••" required />
              </div>
            )}
            {error && <div className="auth-error">{error}</div>}
            <button type="submit" className="auth-submit" disabled={loading}>
              {loading ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
