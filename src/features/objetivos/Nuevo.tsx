import { useState } from 'react'
import type { Item } from '../../data/ejemplo'
import type { Vista } from '../../app/App'
import { Lista } from '../../shared/ui'
export default function Nuevo({ agregar, ir }: { agregar: (n: Item[]) => void; ir: (v: Vista) => void }) {
  const [texto, setTexto] = useState('')
  const [plan, setPlan] = useState<Item[]>()
  const crear = () => {
    const base = { detalle: texto.trim(), hecho: false }
    setPlan([
      { ...base, id: crypto.randomUUID(), tipo: 'habito', titulo: 'Dedicar 10 minutos al día' },
      { ...base, id: crypto.randomUUID(), tipo: 'tarea', titulo: 'Anotar el primer paso' },
    ])
  }
  return (
    <>
      <h1>Nuevo objetivo</h1>
      <label>¿Qué quieres lograr?<input value={texto} onChange={e => { setTexto(e.target.value); setPlan(undefined) }} placeholder="Dormir mejor" /></label>
      {!plan ? <button className="principal" disabled={!texto.trim()} onClick={crear}>Ver plan de ejemplo</button> : (
        <>
          <p className="suave">Ejemplo fijo. La IA lo personalizará cuando la conectemos.</p>
          <Lista titulo="Tu plan" items={plan} />
          <button className="principal" onClick={() => agregar(plan)}>Agregar a Hoy</button>
        </>
      )}
      <button className="secundario" onClick={() => ir('hoy')}>Cancelar</button>
    </>
  )
}
