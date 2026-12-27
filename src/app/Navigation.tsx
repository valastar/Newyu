import type { CSSProperties } from 'react'
import { Icon } from '../shared/components'

const GROUPS = [
  { id: 'today', name: 'Hoy', icon: 'home', areas: [['today', 'Hoy']] },
  { id: 'plan', name: 'Mi plan', icon: 'assignment', areas: [['goals', 'Objetivos'], ['habits', 'Hábitos'], ['tasks', 'Tareas']] },
  { id: 'health', name: 'Salud', icon: 'favorite', areas: [['fitness', 'Fitness'], ['nutrition', 'Alimentación']] },
]

type Props = { view: string; setView: (v: string) => void; hidden: string[] }

const visible = (hidden: string[]) =>
  GROUPS.map(g => ({ ...g, areas: g.areas.filter(([id]) => !hidden.includes(id)) })).filter(g => g.areas.length > 0)

const position = (i: number, n: number) => ({ '--i': i, '--n': n }) as CSSProperties

export const viewOrder = (hidden: string[]) => visible(hidden).flatMap(g => g.areas.map(([id]) => id))

export const groupTitle = (view: string) => GROUPS.find(g => g.areas.some(([id]) => id === view))?.name

export function NavBar({ view, setView, hidden }: Props) {
  const groups = visible(hidden)
  const current = groups.findIndex(g => g.areas.some(([id]) => id === view))
  return (
    <nav aria-label="Principal">
      {current >= 0 && <span className="linea" style={position(current, groups.length)} />}
      {groups.map((g, i) => (
        <button key={g.id} aria-current={i === current ? 'page' : undefined} onClick={() => i !== current && setView(g.areas[0][0])}>
          <Icon name={g.icon} />
          {g.name}
        </button>
      ))}
    </nav>
  )
}

export function AreaSelector({ view, setView, hidden }: Props) {
  const group = visible(hidden).find(g => g.areas.some(([id]) => id === view))
  if (!group || group.areas.length < 2) return null
  const current = group.areas.findIndex(([id]) => id === view)
  return (
    <div key={group.id} className="selector" style={position(current, group.areas.length)}>
      <span className="pulgar" />
      {group.areas.map(([id, name]) => (
        <button key={id} aria-pressed={view === id} onClick={() => setView(id)}>{name}</button>
      ))}
    </div>
  )
}