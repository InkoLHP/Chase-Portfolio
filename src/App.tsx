import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowDownRight, ArrowUpRight, MapPin, Menu, MoveUpRight, X } from 'lucide-react'
import { character } from './data/characterData'
import LightCables from './components/LightCables'
import FlipCard from './components/FlipCard'
import SplitFlapText from './components/SplitFlapText'
import ModelViewer from './components/ModelViewer'
import MusicHud from './components/MusicHud'

const navItems = [
  { id: 'dossier', label: 'Dossiê', code: '01' },
  { id: 'ficha', label: 'Ficha', code: '02' },
  { id: 'orbit', label: 'Órbita', code: '03' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const reduceMotion = useReducedMotion()
  const entrance = reduceMotion ? {} : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } }

  function closeMenu() { setMenuOpen(false) }

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Chase Hudson, início"><span className="wordmark-mark">CH<span>.</span></span><span className="wordmark-caption">DOSSIÊ DE PISTA</span></a>
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Navegação principal">
          {navItems.map((item) => <a key={item.id} href={`#${item.id}`} onClick={closeMenu}><span>{item.code}</span>{item.label}</a>)}
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}>{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <section id="top" className="hero">
        <LightCables className="hero-cables" background="#101113" baseColor="#023E73" accentColor="#034C8C" highlight="#4A79D9" count={28} speed={0.24} />
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-number">CH<span>.</span></div>
        <motion.div className="hero-copy" {...entrance}>
          <span className="eyebrow"><span className="eyebrow-line" /> ARQUIVO DE PERSONAGEM <span>LOS ANGELES · CIENFUEGOS</span></span>
          <h1>CHASE<br /><span className="hero-title-bottom"><i>HUDSON</i><img src="/redbull-mark.png" alt="" /></span></h1>
          <div className="hero-subline"><span>PEREZ</span><span className="subline-rule" /><span>{character.age} ANOS · EUA / CUBA</span></div>
          <p className="hero-deck">Entre a mesa da Trench e as ruas de Los Angeles, sempre houve um lugar onde ele se sentia em casa: atrás do volante.</p>
          <a className="text-link" href="#dossier">ENTRAR NO DOSSIÊ <ArrowDownRight size={15} /></a>
          <div className="hero-flap-lockup"><span className="hero-flap-label">PROJETO / CARRO AZUL</span><SplitFlapText text="AZUL NO ASFALTO" charset="alpha" tileColor="#012340" textColor="#4A79D9" tileStyle="minimal" tileRadius={3} gap={1} fontSize={15} padTo={15} flipsPerChar={5} flipDuration={0.1} stagger={0.018} glare={0} depth={0.35} loop={false} intro className="hero-flap" /></div>
        </motion.div>
        <div className="portrait-stage">
          <div className="portrait-halo" />
          <div className="portrait-frame">
            <div className="portrait-frame-top"><span>RETRATO / 01</span><span>CHP · ARQUIVO</span></div>
            <img className="chase-portrait" src="/chase-hudson.jpeg" alt="Retrato de Chase Hudson Perez, com cabelos loiros ondulados, olhos azuis e casaco escuro." />
            <div className="portrait-photo-mark" aria-hidden="true">+</div>
            <div className="portrait-frame-bottom"><span>OLHOS AZUIS · CICATRIZ NA SOBRANCELHA</span><span>01 / 06</span></div>
          </div>
          <div className="portrait-coordinate"><MapPin size={12} /> 34° 03′ N&nbsp; / &nbsp;118° 15′ W</div>
        </div>
        <div className="hero-bottomline"><span>LAS / CA · CUBA</span><span>01 — PERFIL</span><span>SCROLL PARA EXPLORAR <ArrowDown size={12} /></span></div>
      </section>

      <section id="dossier" className="section dossier-section">
        <div className="section-heading"><span className="section-index">01 / DOSSIÊ</span><span className="section-kicker">DUAS ROTINAS · UM VOLANTE</span></div>
        <div className="dossier-layout">
          <div className="dossier-title"><p className="overline">DE CUBA A LOS ANGELES</p><h2>O motor<br />sempre <i>chamou</i></h2><div className="red-rule" /><p className="pull-quote">“É apenas nas ruas, ouvindo o motor responder ao menor toque, que sente estar onde deveria.”</p><span className="quote-source">DOSSIÊ · PERSONALIDADE</span></div>
          <div className="dossier-copy"><p className="lead-copy">Chase cresceu entre dois lares. Passou a infância em Cienfuegos com a mãe, Elena, e se mudou para Los Angeles aos cinco anos com o pai, Robert. A distância nunca apagou nenhum dos dois lugares.</p><p>Robert ensinou o filho a dirigir e abriu a porta da garagem para sua curiosidade. Chase aprendeu manutenção na prática, estudou Administração e construiu uma carreira respeitada na Trench Extraction™. Mas a paixão que o acompanhava desde o carrinho elétrico continuou nas corridas clandestinas da cidade.</p><p>Carismático e leal, também é competitivo, orgulhoso e propenso a agir antes de pensar. O acidente que deixou marcas na sobrancelha e na perna não encerrou sua vida nas pistas. Mais tarde, um impulso contra Madison custou a carreira corporativa que ele levou cinco anos para construir.</p>
            <div className="dossier-facts"><div><span>ORIGEM</span><strong>Cienfuegos<br />Los Angeles</strong></div><div><span>FORMAÇÃO</span><strong>Administração</strong></div><div><span>ASSINATURA</span><strong>Jaqueta vermelha<br />Carro azul</strong></div></div>
          </div>
        </div>
        <div className="split-caption"><span>DOIS LUGARES QUE CHAMA DE LAR</span><span>34° 01′ N — CUBA <i>↔</i> 34° 03′ N — LOS ANGELES</span></div>
      </section>

      <section id="ficha" className="section ficha-section">
        <div className="section-heading"><span className="section-index">02 / FICHA</span><span className="section-kicker">FICHA DE PILOTO / VISUAL 3D</span></div>
        <div className="ficha-layout">
          <div className="ficha-intro"><p className="overline">ARQUIVO DE PILOTO / CH-P</p><h2>Por trás<br />do <i>volante</i></h2><p>Um perfil de Chase em duas faces. Vire o card para consultar os fatos registrados no dossiê.</p><span className="ficha-hint">CLIQUE OU PRESSIONE ENTER PARA VIRAR</span></div>
          <div className="ficha-exhibits">
          <div className="ficha-card-wrap">
            <div className="exhibit-heading"><span>01 / IDENTIDADE</span><span>FICHA DE PILOTO</span></div>
            <FlipCard
              ariaLabel="Ficha de Chase Hudson. Clique ou pressione Enter para virar."
              axis="y" flipOnClick draggable tilt tiltMax={9} glare glareOpacity={0.14}
              hoverScale={1.025} perspective={1100} stiffness={170} damping={20}
              width={320} height={320} radius={14} background="#012340" color="#F2F2F2"
              shadow shadowColor="#000000" shadowOpacity={0.48} className="chase-driver-flip"
              front={<div className="driver-card-front"><img src="/chase-character-template.png" alt="" /></div>}
              back={<div className="driver-card-back"><div className="driver-card-backline"><span>DOSSIÊ / PILOTO</span><span>1,88 M</span></div><h3>FICHA DO<br /><i>PILOTO</i></h3><div className="driver-card-facts"><div><span>ORIGEM</span><strong>Cienfuegos, Cuba<br />Los Angeles, EUA</strong></div><div><span>FORMAÇÃO</span><strong>Administração · Trench Extraction™</strong></div><div><span>ESPECIALIDADE</span><strong>Pilotagem sob pressão · mecânica autodidata</strong></div><div><span>PARCERIA</span><strong>Tony Davis · mecânico de confiança</strong></div><div><span>MARCAS</span><strong>Cicatriz na sobrancelha · fratura na perna esquerda</strong></div></div></div>}
            />
          </div>
          <div className="ficha-car-wrap">
            <div className="exhibit-heading"><span>02 / GARAGEM</span><span>MODELO 3D · R34</span></div>
            <ModelViewer url="/assets/cars/brians-r34.glb" />
            <div className="car-model-caption"><span>NISSAN SKYLINE GT-R / R34</span><span>ARRASTE PARA GIRAR</span></div>
          </div>
          </div>
        </div>
      </section>

      <section id="orbit" className="section orbit-section">
        <div className="section-heading"><span className="section-index">03 / ÓRBITA</span><span className="section-kicker">PESSOAS E ORGANIZAÇÕES DA HISTÓRIA</span></div>
        <div className="marquee-shell" aria-label={`Organizações e lugares: ${character.orbit.join(', ')}`}><motion.div className="marquee-track" animate={reduceMotion ? undefined : { x: ['0%', '-50%'] }} transition={{ duration: 30, ease: 'linear', repeat: Infinity }}>{[...character.orbit, ...character.orbit].map((name, i) => <span key={`${name}-${i}`}>{name}<i>✳</i></span>)}</motion.div></div>
        <div className="orbit-header"><h2>Quem segue<br /><i>ao lado?</i></h2><p>Aliados, família e a rivalidade que mudou a direção da história.</p></div>
        <div className="relationship-grid">{character.relationships.map((person, i) => <article className={`relationship-card ${i === 0 ? 'featured-card' : ''}`} key={person.name}><div className="card-topline"><span>CONTATO / {String(i + 1).padStart(2, '0')}</span><ArrowUpRight size={15} /></div><div className="card-monogram">{person.name.split(' ').map((part) => part[0]).join('').slice(0, 2)}</div><h3>{person.name}</h3><span className="card-role">{person.role}</span><p>{person.note}</p><div className="card-status"><span className="status-mark" />{person.status}</div></article>)}</div>
      </section>

      <footer className="site-footer"><a className="wordmark" href="#top"><span className="wordmark-mark">CH<span>.</span></span><span className="wordmark-caption">DOSSIÊ DE PISTA</span></a><span>CHASE HUDSON PEREZ</span><a href="#top" className="back-top">VOLTAR AO TOPO <MoveUpRight size={13} /></a></footer>
      <div className="side-index" aria-hidden="true"><span>CH-P</span><span className="side-line" /><span>LA / CFW</span></div>
      <MusicHud />
    </main>
  )
}

export default App
