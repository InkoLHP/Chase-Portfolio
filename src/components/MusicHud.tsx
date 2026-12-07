import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Pause, Play, Volume2 } from 'lucide-react'
import './MusicHud.css'

const bars = [0.42, 0.82, 0.58, 1, 0.5, 0.74, 0.36]

export default function MusicHud() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [levels, setLevels] = useState(bars.map(() => 0.14))
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!playing || reduceMotion) {
      setLevels(bars.map(() => (playing ? 0.42 : 0.14)))
      return
    }
    const interval = window.setInterval(() => {
      setLevels(bars.map(() => 0.2 + Math.random() * 0.8))
    }, 130)
    return () => window.clearInterval(interval)
  }, [playing, reduceMotion])

  async function togglePlayback() {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
      setPlaying(false)
      return
    }
    try {
      await audio.play()
      setPlaying(true)
    } catch {
      setPlaying(false)
    }
  }

  return (
    <aside className="music-hud" aria-label="Player de música">
      <audio ref={audioRef} src="/audio/havana.mp3" loop preload="none" onPause={() => setPlaying(false)} onPlay={() => setPlaying(true)} />
      <div className="music-hud-art" aria-hidden="true"><Volume2 size={15} /></div>
      <div className="music-hud-track">
        <span className="music-hud-label">{playing ? 'NOW PLAYING' : 'TEAM RADIO / MUSIC'}</span>
        <strong>HAVANA <i>·</i> CAMILA CABELLO</strong>
        <span className="music-hud-credit">MICRO INTERACTION BY SKIPER UI</span>
      </div>
      <div className="music-hud-wave" aria-hidden="true">
        {levels.map((level, index) => (
          <motion.span key={index} animate={{ height: `${Math.max(3, level * 20)}px` }} transition={{ type: 'spring', stiffness: 320, damping: 16 }} />
        ))}
      </div>
      <button className="music-hud-toggle" type="button" onClick={togglePlayback} aria-label={playing ? 'Pausar Havana' : 'Tocar Havana'} aria-pressed={playing}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={playing ? 'pause' : 'play'} initial={reduceMotion ? false : { opacity: 0, scale: 0.65 }} animate={{ opacity: 1, scale: 1 }} exit={reduceMotion ? undefined : { opacity: 0, scale: 0.65 }} transition={{ duration: 0.14 }}>
            {playing ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
          </motion.span>
        </AnimatePresence>
      </button>
    </aside>
  )
}
