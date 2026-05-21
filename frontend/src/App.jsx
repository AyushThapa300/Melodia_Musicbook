import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { PlayerProvider } from './context/PlayerContext'
import Sidebar from './components/Sidebar'
import PlayerBar from './components/Player/PlayerBar'
import LibraryPage from './pages/LibraryPage'
import UploadPage from './pages/UploadPage'
import PlaylistsPage from './pages/PlaylistsPage'
import MySongsPage from './pages/MySongsPage'
import AuthPage from './pages/AuthPage'

function PrivateLayout() {
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<LibraryPage />} />
          <Route path="/upload" element={<UploadPage />} />
          <Route path="/playlists" element={<PlaylistsPage />} />
          <Route path="/my-songs" element={<MySongsPage />} />
        </Routes>
      </main>
      <div className="player-bar-wrap">
        <PlayerBar />
      </div>
    </div>
  )
}

function AppRoutes() {
  const { user, loading } = useAuth()
  if (loading) return (
    <div style={{ display:'flex', alignItems:'center', justifyContent:'center', height:'100vh', color:'#8888a0', fontFamily:'DM Sans, sans-serif' }}>
      Loading...
    </div>
  )
  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/" /> : <AuthPage />} />
      <Route path="/*" element={user ? <PrivateLayout /> : <Navigate to="/login" />} />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <PlayerProvider>
          <AppRoutes />
        </PlayerProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
