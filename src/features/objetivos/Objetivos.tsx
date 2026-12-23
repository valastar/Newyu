import type { Item } from '../../data/ejemplo'
import type { Vista } from '../../app/App'
import { Lista } from '../../shared/ui'
export default function Objetivos({ items, ir }: { items: Item[]; ir: (v: Vista) => void }) {
  const habitos = items.filter(i => i.tipo === 'habito')
  const nombres = [...new Set(habitos.map(i => i.detalle))]
  return (
    <>
      <h1>Objetivos</h1>
      {nombres.map(n => <Lista key={n} titulo={n} items={habitos.filter(h => h.detalle === n).map(h => ({ ...h, detalle: 'Hábito', hecho: false }))} />)}
      <button className="principal" onClick={() => ir('nuevo')}>Nuevo objetivo</button>
    </>
  )
}
