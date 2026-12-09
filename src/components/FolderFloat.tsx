import { useState } from 'react'
import './FolderFloat.css'

type FolderFloatProps = {
  label: string
  sublabel: string
  item: string
  onSelect: () => void
}

export default function FolderFloat({ label, sublabel, item, onSelect }: FolderFloatProps) {
  const [open, setOpen] = useState(false)

  return (
    <div className={`folder-float${open ? ' is-open' : ''}`}>
      {open && <button className="folder-float__item" type="button" onClick={() => { setOpen(false); onSelect() }}>{item}<span>↗</span></button>}
      <button className="folder-float__folder" type="button" aria-expanded={open} onClick={() => setOpen(value => !value)}>
        <span className="folder-float__paper" />
        <span className="folder-float__front"><strong>{label}</strong><small>{sublabel}</small></span>
      </button>
      <span className="folder-float__hint">{open ? 'SELECIONE O ARQUIVO' : 'CLIQUE PARA ABRIR'}</span>
    </div>
  )
}
