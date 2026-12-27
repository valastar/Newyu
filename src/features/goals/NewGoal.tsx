import { useState } from 'react'

// Flujo del MVP, todavía sin conectar a la app
export default function NewGoal({ onCreate, onCancel }: { onCreate: (goal: string) => void; onCancel: () => void }) {
  const [goal, setGoal] = useState('')
  return <>
    <h1>Nuevo objetivo</h1>
    <label>¿Qué quieres lograr?<input value={goal} onChange={e => setGoal(e.target.value)} placeholder="Dormir mejor" /></label>
    <button className="primario" disabled={!goal.trim()} onClick={() => onCreate(goal.trim())}>Crear</button>
    <button className="enlace" onClick={onCancel}>Cancelar</button>
  </>
}