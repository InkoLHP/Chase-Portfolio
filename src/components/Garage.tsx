import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Gauge, MapPin, Zap, Disc3, Activity } from 'lucide-react'
import ModelViewer from './ModelViewer'

const cars = [
  {
    id: 'blue-r34',
    name: 'Blue R34',
    brand: 'Nissan',
    model: 'Skyline GT-R · R34',
    category: 'PROJETO PESSOAL / NOITE',
    url: '/assets/cars/brians-r34.glb',
    stats: [
      { label: 'VELOCIDADE', value: 92, icon: Gauge },
      { label: 'ACELERAÇÃO', value: 88, icon: Zap },
      { label: 'FREIO', value: 84, icon: Disc3 },
      { label: 'CONTROLE', value: 90, icon: Activity },
    ],
    accent: '#4A79D9',
  },
  {
    id: 'mustang-gt3',
    name: 'Mustang GT3',
    brand: 'Ford',
    model: 'Mustang GT3',
    category: 'CORRIDA / GT3',
    url: '/assets/cars/ford-mustang-gt3.glb',
    stats: [
      { label: 'VELOCIDADE', value: 91, icon: Gauge },
      { label: 'ACELERAÇÃO', value: 94, icon: Zap },
      { label: 'FREIO', value: 96, icon: Disc3 },
      { label: 'CONTROLE', value: 89, icon: Activity },
    ],
    accent: '#f0a23a',
  },
]

export default function Garage() {
  const sectionRef = useRef<HTMLElement>(null)
  const [doorOpen, setDoorOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const [modelLoaded, setModelLoaded] = useState(false)
  const reduceMotion = useReducedMotion()
  const currentCar = cars[activeIndex]

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    if (reduceMotion) {
      setDoorOpen(true)
      return
    }
    let openTimer: number | undefined
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        openTimer = window.setTimeout(() => setDoorOpen(true), 350)
        observer.disconnect()
      }
    }, { threshold: 0.22 })
    observer.observe(section)
    return () => {
      observer.disconnect()
      if (openTimer) window.clearTimeout(openTimer)
    }
  }, [reduceMotion])

  function changeCar(direction: number) {
    setModelLoaded(false)
    setActiveIndex((index) => (index + direction + cars.length) % cars.length)
  }

  function selectCar(index: number) {
    setModelLoaded(false)
    setActiveIndex(index)
  }

  const handleModelLoaded = useCallback(() => setModelLoaded(true), [])

  return (
    <section id="garage" ref={sectionRef} className="section garage-section">
      <div className="section-heading"><span className="section-index">04 / GARAGEM</span><span className="section-kicker">MÁQUINAS DO PILOTO / VISUAL 3D</span></div>
      <div className="garage-intro">
        <div><p className="overline">A PORTA DA OFICINA DE ROBERT</p><h2>Onde o motor<br /><i>acorda.</i></h2></div>
        <p>Do projeto azul que Chase ajusta com Tony ao Mustang GT3. Escolha uma máquina e gire o modelo para olhar de todos os ângulos.</p>
      </div>

      <div className="garage-layout">
        <div className={`garage-stage ${doorOpen ? 'garage-stage-open' : ''}`} aria-label="Garagem de Chase">
          <img className="garage-background" src="/garage-open.png" alt="" />
          <div className="garage-backglow" />
          <ModelViewer
            url={currentCar.url}
            className={currentCar.id === 'mustang-gt3' ? 'garage-model garage-model-mustang' : 'garage-model'}
            cameraPosition={[4.6, 2, 5.8]}
            rotationSpeed={0.08}
            ariaLabel={`${currentCar.brand} ${currentCar.model} em visualização 3D. Arraste para girar.`}
            onModelLoaded={handleModelLoaded}
          />
          {!modelLoaded && <div className="garage-loading"><span />CARREGANDO MODELO 3D</div>}
          <div className={`garage-door ${doorOpen ? 'is-open' : ''}`} aria-hidden="true">
            <img src="/garage-door.png" alt="" />
            <span className="garage-door-slats" />
          </div>
          <div className="garage-stage-readout"><span className="garage-live-dot" />{doorOpen ? 'PORTA / ABERTA' : 'PORTA / FECHADA'}</div>
          <div className="garage-car-number">{String(activeIndex + 1).padStart(2, '0')}<i> / 02</i></div>
          <button className="garage-arrow garage-arrow-prev" onClick={() => changeCar(-1)} aria-label="Ver carro anterior"><ArrowLeft /></button>
          <button className="garage-arrow garage-arrow-next" onClick={() => changeCar(1)} aria-label="Ver próximo carro"><ArrowRight /></button>
          <div className="garage-ground-glow" style={{ backgroundColor: currentCar.accent, color: currentCar.accent }} />
        </div>

        <aside className="garage-info" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div key={currentCar.id} className="garage-info-inner" initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={reduceMotion ? undefined : { opacity: 0, y: -8 }} transition={{ duration: reduceMotion ? 0 : 0.28 }}>
              <div className="garage-info-top"><span>CH-P / FROTA</span><span>{String(activeIndex + 1).padStart(2, '0')} — 02</span></div>
              <p className="garage-car-category" style={{ color: currentCar.accent }}>{currentCar.category}</p>
              <h3>{currentCar.name}</h3>
              <div className="garage-car-meta"><span>MARCA</span><strong>{currentCar.brand}</strong><span>MODELO</span><strong>{currentCar.model}</strong></div>
              <div className="garage-stats-heading"><span>ATRIBUTOS DE JOGO</span><span>0—100</span></div>
              <div className="garage-stats">
                {currentCar.stats.map((stat, index) => {
                  const Icon = stat.icon
                  return <div className="garage-stat" key={stat.label}>
                    <div className="garage-stat-label"><Icon size={14} /><span>{stat.label}</span><strong>{stat.value}</strong></div>
                    <div className="garage-stat-track"><motion.span style={{ backgroundColor: currentCar.accent }} initial={reduceMotion ? false : { scaleX: 0 }} animate={{ scaleX: stat.value / 100 }} transition={{ duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : index * 0.08 }} /></div>
                  </div>
                })}
              </div>
              <p className="garage-stat-note">NOTAS DE JOGO / NÃO SÃO ESPECIFICAÇÕES DE FÁBRICA</p>
              <div className="garage-info-footer"><span><MapPin size={12} /> LOS ANGELES, CA</span><span>GIRE O MODELO 3D</span></div>
            </motion.div>
          </AnimatePresence>
        </aside>
      </div>
      <div className="garage-selector" aria-label="Selecionar carro">
        {cars.map((car, index) => <button key={car.id} className={index === activeIndex ? 'is-active' : ''} onClick={() => selectCar(index)} aria-pressed={index === activeIndex}><span>{String(index + 1).padStart(2, '0')}</span>{car.name}</button>)}
      </div>
    </section>
  )
}
