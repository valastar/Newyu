import type { CSSProperties } from 'react'

const GRUPOS = [
  { id: 'inicio', nombre: 'Inicio', icono: 'home', areas: [['inicio', 'Inicio']] },
  { id: 'plan', nombre: 'Mi plan', icono: 'assignment', areas: [['objetivos', 'Objetivos'], ['habitos', 'Hábitos'], ['rutinas', 'Rutinas'], ['productividad', 'Tareas']] },
  { id: 'salud', nombre: 'Salud', icono: 'favorite', areas: [['fitness', 'Fitness'], ['alimentacion', 'Alimentación']] },
  { id: 'progreso', nombre: 'Progreso', icono: 'bar_chart', areas: [['seguimiento', 'Seguimiento']] },
]

type Props = { vista: string; setVista: (v: string) => void; ocultas: string[] }

const visibles = (ocultas: string[]) =>
  GRUPOS.map(g => ({ ...g, areas: g.areas.filter(([id]) => !ocultas.includes(id)) })).filter(g => g.areas.length > 0)

const posicion = (i: number, n: number) => ({ '--i': i, '--n': n }) as CSSProperties

export const ordenVistas = (ocultas: string[]) => visibles(ocultas).flatMap(g => g.areas.map(([id]) => id))

export const tituloGrupo = (vista: string) => GRUPOS.find(g => g.areas.some(([id]) => id === vista))?.nombre

export function BarraNav({ vista, setVista, ocultas }: Props) {
  const grupos = visibles(ocultas)
  const actual = grupos.findIndex(g => g.areas.some(([id]) => id === vista))
  return (
    <nav aria-label="Principal">
      {actual >= 0 && <span className="linea" style={posicion(actual, grupos.length)} />}
      {grupos.map((g, i) => (
        <button key={g.id} aria-current={i === actual ? 'page' : undefined} onClick={() => i !== actual && setVista(g.areas[0][0])}>
          <span className="material-symbols-outlined" aria-hidden="true">{g.icono}</span>
          {g.nombre}
        </button>
      ))}
    </nav>
  )
}

export function SelectorArea({ vista, setVista, ocultas }: Props) {
  const grupo = visibles(ocultas).find(g => g.areas.some(([id]) => id === vista))
  if (!grupo || grupo.areas.length < 2) return null
  const actual = grupo.areas.findIndex(([id]) => id === vista)
  return (
    <div key={grupo.id} className="selector" style={posicion(actual, grupo.areas.length)}>
      <span className="pulgar" />
      {grupo.areas.map(([id, nombre]) => (
        <button key={id} aria-pressed={vista === id} onClick={() => setVista(id)}>{nombre}</button>
      ))}
    </div>
  )
}