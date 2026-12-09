import { useState, type FormEvent } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowDownRight, MapPin, Menu, MoveUpRight, X } from 'lucide-react'
import { character } from './data/characterData'
import LightCables from './components/LightCables'
import FlipCard from './components/FlipCard'
import SplitFlapText from './components/SplitFlapText'
import MusicHud from './components/MusicHud'
import ImportantPeople from './components/ImportantPeople'
import FirstVisitIntro from './components/FirstVisitIntro'
import Garage from './components/Garage'
import FolderFloat from './components/FolderFloat'
import FuzzyText from './components/FuzzyText'

const FICHA_PASSWORD = '1982'

const navItems = [
  { id: 'dossier', label: 'Dossiê', code: '01' },
  { id: 'ficha', label: 'Ficha', code: '02' },
  { id: 'orbit', label: 'Órbita', code: '03' },
  { id: 'garage', label: 'Garagem', code: '04' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [sheetPassword, setSheetPassword] = useState('')
  const [sheetUnlocked, setSheetUnlocked] = useState(false)
  const [sheetPromptOpen, setSheetPromptOpen] = useState(false)
  const [sheetError, setSheetError] = useState(false)
  const reduceMotion = useReducedMotion()
  const entrance = reduceMotion ? {} : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } }

  function closeMenu() { setMenuOpen(false) }

  function unlockSheet(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sheetPassword === FICHA_PASSWORD) {
      setSheetUnlocked(true)
      setSheetError(false)
      return
    }
    setSheetError(true)
    window.setTimeout(() => setSheetError(false), 1700)
  }

  return (
    <main>
      <FirstVisitIntro />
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
        <div className="section-heading"><span className="section-index">02 / FICHA</span><span className="section-kicker">ARQUIVO DO INVESTIGADOR</span></div>
        <div className="ficha-layout">
          <div className="ficha-intro"><p className="overline">ARQUIVO DE INVESTIGADOR / CH-P</p><h2>Por trás<br />do <i>volante</i></h2><p>O documento completo e o card de identidade de Chase, lado a lado. A ficha é exibida diretamente do Google Drive.</p><span className="ficha-hint">CLIQUE OU PRESSIONE ENTER PARA VIRAR O CARD</span></div>
          <div className="ficha-exhibits">
          <div className="ficha-card-wrap">
            <div className="exhibit-heading"><span>01 / IDENTIDADE</span></div>
            <FlipCard
              ariaLabel="Ficha de Chase Hudson. Clique ou pressione Enter para virar."
              axis="y" flipOnClick draggable tilt tiltMax={9} glare glareOpacity={0.14}
              hoverScale={1.025} perspective={1100} stiffness={170} damping={20}
              width={320} height={320} radius={14} background="#012340" color="#F2F2F2"
              shadow shadowColor="#000000" shadowOpacity={0.48} className="chase-driver-flip"
              front={<div className="driver-card-front"><img src="/chase-character-template.png" alt="" /></div>}
              back={<div className="driver-card-back"><div className="driver-card-backline"><span>IDENTIDADE / INVESTIGADOR</span><span>CH-P</span></div><h3>CHASE<br /><i>HUDSON PEREZ</i></h3><div className="driver-card-facts"><div><span>IDADE</span><strong>{character.age} anos · {character.birthday}</strong></div><div><span>OCUPAÇÃO</span><strong>Administração · Trench Extraction™</strong></div><div><span>ORIGEM</span><strong>Cienfuegos, Cuba</strong></div><div><span>RESIDÊNCIA</span><strong>Los Angeles, Estados Unidos</strong></div><div><span>PERFIL</span><strong>Piloto · mecânico autodidata · parceiro de Tony</strong></div></div><p className="driver-card-note">Dados de identidade e biografia do investigador.</p></div>}
            />
          </div>
          <div className="ficha-pdf-wrap">
            <div className="exhibit-heading"><span>02 / ARQUIVO RESTRITO</span></div>
            {!sheetUnlocked ? (
              <div className={`sheet-lock-screen${sheetError ? ' has-error' : ''}`}>
                <FolderFloat label="ARQUIVO CH-P" sublabel="FICHA DE INVESTIGADOR · RESTRITO" item="SOLICITAR ACESSO" onSelect={() => setSheetPromptOpen(true)} />
                {sheetPromptOpen && <form className="sheet-password-form" onSubmit={unlockSheet}>
                  <label htmlFor="sheet-password">SENHA DE ACESSO</label>
                  <div className="sheet-password-row"><input id="sheet-password" type="password" value={sheetPassword} onChange={event => setSheetPassword(event.target.value)} placeholder="••••" autoComplete="off" inputMode="numeric" aria-invalid={sheetError} /><button type="submit">DESBLOQUEAR <span>↗</span></button></div>
                  {sheetError && <FuzzyText className="sheet-password-error">ACESSO NEGADO / SENHA INCORRETA</FuzzyText>}
                  <p>O conteúdo será aberto nesta área após a validação.</p>
                </form>}
                {!sheetPromptOpen && !sheetError && <p className="sheet-lock-caption">ARQUIVO LACRADO · AUTORIZAÇÃO NECESSÁRIA</p>}
              </div>
            ) : <>
              <div className="sheet-unlocked-bar"><span><i /> ACESSO AUTORIZADO</span><a href="https://drive.google.com/file/d/1VvtWeBX6FIelCtzk1IvPhsPuZmU_LqwY/view" target="_blank" rel="noreferrer">ABRIR NO DRIVE ↗</a></div>
              <iframe className="ficha-pdf" src="https://drive.google.com/file/d/1VvtWeBX6FIelCtzk1IvPhsPuZmU_LqwY/preview" title="Ficha de Call of Cthulhu de Chase Hudson Perez" loading="lazy" allow="autoplay" />
            </>}
          </div>
          </div>
        </div>
      </section>

      <section id="orbit" className="section orbit-section">
        <div className="section-heading"><span className="section-index">03 / ÓRBITA</span><span className="section-kicker">PESSOAS E ORGANIZAÇÕES DA HISTÓRIA</span></div>
        <div className="marquee-shell" aria-label={`Organizações e lugares: ${character.orbit.join(', ')}`}><motion.div className="marquee-track" animate={reduceMotion ? undefined : { x: ['0%', '-50%'] }} transition={{ duration: 30, ease: 'linear', repeat: Infinity }}>{[...character.orbit, ...character.orbit].map((name, i) => <span key={`${name}-${i}`}>{name}<i>✳</i></span>)}</motion.div></div>
        <div className="orbit-header"><h2>Quem segue<br /><i>ao lado?</i></h2><p>Aliados, família e a rivalidade que mudou a direção da história.</p></div>
        <ImportantPeople />
      </section>

      <Garage />

      <footer className="site-footer"><a className="wordmark" href="#top"><span className="wordmark-mark">CH<span>.</span></span><span className="wordmark-caption">DOSSIÊ DE PISTA</span></a><span>CHASE HUDSON PEREZ</span><a href="#top" className="back-top">VOLTAR AO TOPO <MoveUpRight size={13} /></a></footer>
      <div className="side-index" aria-hidden="true"><span>CH-P</span><span className="side-line" /><span>LA / CFW</span></div>
      <MusicHud />
    </main>
  )
}

export default App
