import { useState } from 'react'
import type { Item } from '../../data/ejemplo'
import type { Vista } from '../../app/App'
import { Lista } from '../../shared/ui'

export default function Hoy({ items, alternar, ir }: { items: Item[]; alternar: (id: string) => void; ir: (v: Vista) => void }) {
  const hoy = new Date()
  const [dia, setDia] = useState(hoy.getDate())
  const semana = Array.from({ length: 7 }, (_, n) => {
    const f = new Date(hoy)
    f.setDate(hoy.getDate() - ((hoy.getDay() + 6) % 7) + n)
    return f
  })
  const hechos = items.filter(i => i.hecho).length
  return (
    <>
      <header>
        <div><small>{hoy.toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' })}</small><h1>Hoy</h1></div>
        <button className="redondo" aria-label="Nuevo objetivo" onClick={() => ir('nuevo')}>+</button>
      </header>
      <div className="semana">
        {semana.map(f => (
          <button key={f.getDate()} aria-pressed={dia === f.getDate()} onClick={() => setDia(f.getDate())}>
            <small>{f.toLocaleDateString('es-MX', { weekday: 'short' })}</small>{f.getDate()}
          </button>
        ))}
      </div>
      {dia !== hoy.getDate() ? <p className="suave">No hay datos de ejemplo para este día.</p> : (
        <>
          <div><p>{hechos} de {items.length} hechos</p><progress value={hechos} max={items.length} /></div>
          <button className="aviso" onClick={() => ir('ajuste')}>¿Semana pesada? Podemos aligerar tu plan.</button>
          <Lista titulo="Hábitos" items={items.filter(i => i.tipo === 'habito')} alternar={alternar} />
          <Lista titulo="Tareas" items={items.filter(i => i.tipo === 'tarea')} alternar={alternar} />
        </>
      )}
    </>
  )
}
