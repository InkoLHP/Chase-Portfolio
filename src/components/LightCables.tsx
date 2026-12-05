import { useEffect, useRef } from 'react'

type LightCablesProps = {
  background?: string
  baseColor?: string
  accentColor?: string
  highlight?: string
  speed?: number
  count?: number
  className?: string
}

/** A lightweight canvas adaptation of the supplied Light Cables backdrop. */
export default function LightCables({
  background = 'transparent',
  baseColor = '#023E73',
  accentColor = '#034C8C',
  highlight = '#4A79D9',
  speed = 0.22,
  count = 24,
  className = '',
}: LightCablesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0
    let frame = 0
    let clock = 0
    let previous = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = rect.width
      height = rect.height
      canvas.width = Math.max(1, Math.round(width * dpr))
      canvas.height = Math.max(1, Math.round(height * dpr))
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw()
    }

    const draw = () => {
      if (!width || !height) return
      context.clearRect(0, 0, width, height)
      if (background !== 'transparent') {
        context.fillStyle = background
        context.fillRect(0, 0, width, height)
      }
      context.globalCompositeOperation = 'lighter'
      const n = Math.max(8, Math.min(40, count))
      const centerX = width * 0.51
      const centerY = height * 0.51
      const span = Math.min(width, height) * 0.62
      const phase = clock * speed

      for (let i = 0; i < n; i += 1) {
        const offset = (i / (n - 1) - 0.5) * span
        const drift = Math.sin(phase + i * 0.19) * 9
        const bend = offset * 0.35 + drift
        const y0 = centerY + offset * 0.72
        const y1 = centerY + offset * 0.12 + bend
        const y2 = centerY - offset * 0.3 + bend * 0.7
        const y3 = centerY + offset * 0.48
        const x0 = -width * 0.08
        const x3 = width * 1.08
        const x1 = width * 0.37
        const x2 = width * 0.59
        const progress = ((phase * 0.07 + i / n) % 1 + 1) % 1
        const pulseX = progress * width

        context.beginPath()
        context.moveTo(x0, y0)
        context.bezierCurveTo(x1, y1, x2, y2, x3, y3)
        context.lineWidth = 8
        context.strokeStyle = baseColor
        context.globalAlpha = 0.1
        context.shadowColor = accentColor
        context.shadowBlur = 12
        context.stroke()

        const gradient = context.createLinearGradient(0, 0, width, 0)
        gradient.addColorStop(0, `${accentColor}30`)
        gradient.addColorStop(Math.max(0, progress - 0.12), `${accentColor}70`)
        gradient.addColorStop(progress, highlight)
        gradient.addColorStop(Math.min(1, progress + 0.09), `${highlight}88`)
        gradient.addColorStop(1, `${accentColor}20`)
        context.beginPath()
        context.moveTo(x0, y0)
        context.bezierCurveTo(x1, y1, x2, y2, x3, y3)
        context.lineWidth = 1.1
        context.strokeStyle = gradient
        context.globalAlpha = 0.58
        context.shadowColor = highlight
        context.shadowBlur = 8
        context.stroke()

        context.beginPath()
        context.arc(pulseX, centerY + offset * 0.2 + bend * 0.85, 1.4, 0, Math.PI * 2)
        context.fillStyle = '#F2F2F2'
        context.globalAlpha = 0.72
        context.shadowColor = highlight
        context.shadowBlur = 10
        context.fill()
      }
      context.globalAlpha = 1
      context.globalCompositeOperation = 'source-over'
      context.shadowBlur = 0
    }

    const tick = (time: number) => {
      if (previous) clock += Math.min(40, time - previous) / 1000
      previous = time
      draw()
      if (!reduced) frame = window.requestAnimationFrame(tick)
    }
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    resize()
    if (!reduced) frame = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [accentColor, background, baseColor, count, highlight, speed])

  return <canvas ref={canvasRef} className={`light-cables ${className}`} aria-hidden="true" />
}
