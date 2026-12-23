import type { Vista } from '../../app/App'
export default function Ajuste({ aplicar, ir }: { aplicar: () => void; ir: (v: Vista) => void }) {
  return (
    <>
      <h1>Vamos más ligero</h1>
      <p>Algunos días se complican. Empecemos con un paso más pequeño.</p>
      <div className="tarjeta bloque"><small>Antes</small><p>Caminar 20 minutos</p><small>Propuesta</small><p><strong>Caminar 10 minutos</strong></p></div>
      <button className="principal" onClick={aplicar}>Usar la propuesta</button>
      <button className="secundario" onClick={() => ir('hoy')}>Dejar como está</button>
    </>
  )
}
