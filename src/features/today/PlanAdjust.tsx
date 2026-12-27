// Flujo del MVP, todavía sin conectar a la app
export default function PlanAdjust({ onApply, onCancel }: { onApply: () => void; onCancel: () => void }) {
  return <>
    <h1>Vamos más ligero</h1>
    <p>Algunos días se complican. Empecemos con un paso más pequeño.</p>
    <div className="card"><small>Antes</small><p>Caminar 20 minutos</p><small>Propuesta</small><p><strong>Caminar 10 minutos</strong></p></div>
    <button className="primario" onClick={onApply}>Usar la propuesta</button>
    <button className="enlace" onClick={onCancel}>Dejar como está</button>
  </>
}