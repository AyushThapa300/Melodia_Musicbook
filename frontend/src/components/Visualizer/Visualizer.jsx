import { usePlayer } from '../../context/PlayerContext'
import './Visualizer.css'

export default function Visualizer() {
  const { isPlaying } = usePlayer()

  return (
    <div className="visualizer-wrap">
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className={`vis-bar ${isPlaying ? 'playing' : ''}`}
          style={{ animationDelay: `${i * 0.08}s`, animationDuration: `${0.6 + Math.random() * 0.6}s` }}
        />
      ))}
    </div>
  )
}