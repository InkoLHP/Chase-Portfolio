import { useEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'

type IntroPhase = 'lights-1' | 'lights-2' | 'lights-3' | 'lights-4' | 'lights-5' | 'green' | 'launch' | 'reveal'

export default function FirstVisitIntro() {
  const [visible, setVisible] = useState(true)
  const [phase, setPhase] = useState<IntroPhase>('lights-1')
  const [carLaunched, setCarLaunched] = useState(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion) {
      setVisible(false)
      return
    }
    const sequence: Array<[number, IntroPhase | 'done']> = [
      [500, 'lights-2'], [1000, 'lights-3'], [1500, 'lights-4'], [2000, 'lights-5'],
      [2900, 'green'], [3400, 'launch'], [3800, 'reveal'], [5000, 'done'],
    ]
    const timers: number[] = []
    timers.push(window.setTimeout(() => {
      sequence.forEach(([delay, next]) => timers.push(window.setTimeout(() => {
        if (next === 'done') setVisible(false)
        else {
          setPhase(next)
          if (next === 'launch') setCarLaunched(true)
        }
      }, delay)))
    }, 0))
    return () => timers.forEach(window.clearTimeout)
  }, [reduceMotion])

  if (!visible) return null

  const lights = Number(phase.slice(-1)) || 5
  return (
    <div className={`first-visit-intro intro-${phase} ${carLaunched ? 'car-launched' : ''}`} aria-label="Abertura de corrida" role="status">
      <div className="intro-curtain intro-curtain-top" />
      <div className="intro-curtain intro-curtain-bottom" />
      <div className="intro-countdown" aria-live="polite">
        <div className="intro-light-bar" aria-label={`${lights} de 5 luzes vermelhas acesas`}>
          {Array.from({ length: 5 }, (_, index) => <span key={index} className={`intro-light ${index < lights ? 'is-lit' : ''}`} />)}
        </div>
        <span className="intro-caption">{phase === 'green' || phase === 'launch' || phase === 'reveal' ? 'LARGADA' : 'PREPARE-SE'}</span>
      </div>
      <div className="intro-green-light" aria-hidden="true"><span /><span /><span /><span /><span /></div>
      <div className="intro-track-line intro-track-one" />
      <div className="intro-track-line intro-track-two" />
      <div className="intro-car"><img className="intro-car-art" src="/chase-car.png" alt="Nissan Skyline R34 azul e branco do Chase" /></div>
    </div>
  )
}
