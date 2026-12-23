import type { Item } from '../data/ejemplo'
export function Lista({ titulo, items, alternar }: { titulo: string; items: Item[]; alternar?: (id: string) => void }) {
  return (
    <section>
      <h2>{titulo}</h2>
      <ul className="tarjeta">
        {items.length === 0 && <li className="suave">Nada por ahora.</li>}
        {items.map(i => (
          <li key={i.id}>
            {alternar && <button className="casilla" aria-pressed={i.hecho} aria-label={`Hecho: ${i.titulo}`} onClick={() => alternar(i.id)}><span>{i.hecho ? '✓' : ''}</span></button>}
            <div className={i.hecho ? 'hecho' : ''}><p>{i.titulo}</p><small>{i.detalle}</small></div>
          </li>
        ))}
      </ul>
    </section>
  )
}
