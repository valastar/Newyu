import { Icon } from './components'
import './row.css'

type Props = { title: string; detail?: string; checked: boolean; onToggle: () => void; onDelete?: () => void }

export default function Row({ title, detail, checked, onToggle, onDelete }: Props) {
  return (
    <div className="renglon">
      <button className="card fila" aria-pressed={checked} onClick={onToggle}>
        <span className="check">{checked && <Icon name="check" />}</span>
        <span className="crece"><strong>{title}</strong>{detail && <small>{detail}</small>}</span>
      </button>
      {onDelete && <button className="borrar" aria-label={`Borrar ${title}`} onClick={onDelete}><Icon name="delete" /></button>}
    </div>
  )
}
