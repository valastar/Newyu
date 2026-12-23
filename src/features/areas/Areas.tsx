import { useState } from 'react'
import type { Item } from '../../data/ejemplo'
import { Lista } from '../../shared/ui'

type P = { items: Item[]; alternar: (id: string) => void; agregar: (i: Item) => void }
export const areas = [
  ['habitos', 'Hábitos y disciplina', 'Construir consistencia'],
  ['productividad', 'Productividad', 'Organizar tareas y tiempo'],
  ['objetivos', 'Objetivos', 'Desarrollo personal'],
  ['rutinas', 'Rutinas', 'Estilo de vida'],
  ['fitness', 'Fitness', 'Actividad física'],
  ['alimentacion', 'Alimentación', 'Nutrición'],
  ['seguimiento', 'Seguimiento', 'Medir progreso'],
] as const
export type Area = (typeof areas)[number][0]

const ejemplos: Record<'rutinas' | 'fitness' | 'alimentacion', [string, string[]][]> = {
  rutinas: [['Mañana', ['Tomar agua', 'Tender la cama', 'Revisar el plan del día']], ['Noche', ['Preparar la ropa', 'Dejar el teléfono', 'Leer un poco']]],
  fitness: [['Rutina de ejemplo', ['Calentamiento, 5 min', 'Sentadillas, 3 × 10', 'Flexiones, 3 × 8', 'Estiramiento, 5 min']]],
  alimentacion: [['Comidas de ejemplo', ['Desayuno: avena con fruta', 'Comida: pollo, arroz y verduras', 'Cena: quesadillas y ensalada']]],
}

function Agregar({ tipo, agregar }: { tipo: Item['tipo']; agregar: P['agregar'] }) {
  const [t, setT] = useState('')
  const guardar = () => {
    if (!t.trim()) return
    agregar({ id: crypto.randomUUID(), tipo, titulo: t.trim(), detalle: tipo === 'habito' ? 'Mis hábitos' : 'Sin hora', hecho: false })
    setT('')
  }
  return (
    <>
      <label>{tipo === 'habito' ? 'Nuevo hábito' : 'Nueva tarea'}<input value={t} onChange={e => setT(e.target.value)} onKeyDown={e => e.key === 'Enter' && guardar()} /></label>
      <button className="principal" disabled={!t.trim()} onClick={guardar}>Agregar</button>
    </>
  )
}

export function Area({ area, items, alternar, agregar }: P & { area: Exclude<Area, 'objetivos'> }) {
  const [marcas, setMarcas] = useState<string[]>([])
  const titulo = areas.find(a => a[0] === area)![1]
  if (area === 'habitos' || area === 'productividad') {
    const tipo = area === 'habitos' ? 'habito' : 'tarea'
    return (<><h1>{titulo}</h1><Lista titulo={tipo === 'habito' ? 'Hábitos' : 'Tareas'} items={items.filter(i => i.tipo === tipo)} alternar={alternar} /><Agregar key={tipo} tipo={tipo} agregar={agregar} /></>)
  }
  if (area === 'seguimiento') {
    return (
      <>
        <h1>{titulo}</h1>
        {([['Hábitos', 'habito'], ['Tareas', 'tarea']] as const).map(([n, t]) => {
          const l = items.filter(i => i.tipo === t), h = l.filter(i => i.hecho).length
          return <div key={t} className="tarjeta bloque"><p>{n}: {h} de {l.length} hoy</p><progress value={h} max={l.length || 1} /></div>
        })}
        <p className="suave">El historial por semana aparecerá cuando guardemos tus datos.</p>
      </>
    )
  }
  return (
    <>
      <h1>{titulo}</h1>
      {ejemplos[area].map(([grupo, pasos]) => (
        <Lista key={grupo} titulo={grupo} alternar={id => setMarcas(m => m.includes(id) ? m.filter(x => x !== id) : [...m, id])}
          items={pasos.map(p => ({ id: grupo + p, tipo: 'tarea', titulo: p, detalle: 'Ejemplo', hecho: marcas.includes(grupo + p) }))} />
      ))}
    </>
  )
}

export default function Indice({ abrir }: { abrir: (a: Area) => void }) {
  return (
    <>
      <h1>Áreas</h1>
      <ul className="tarjeta">
        {areas.map(([id, nombre, funcion]) => <li key={id}><button className="fila" onClick={() => abrir(id)}>{nombre}<small>{funcion}</small></button></li>)}
      </ul>
    </>
  )
}
