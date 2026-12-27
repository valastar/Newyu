import { useEffect, useRef, useState, type ReactNode } from 'react'
import { AreaSelector, NavBar, groupTitle, viewOrder } from './Navigation'
import { initiallyDone, lists, type Entry, type ListId } from '../data/sample'
import type { Store } from '../shared/state'
import { Icon } from '../shared/components'
import TodayScreen from '../features/today/TodayScreen'
import GoalsScreen from '../features/goals/GoalsScreen'
import HabitsScreen from '../features/habits/HabitsScreen'
import TasksScreen from '../features/tasks/TasksScreen'
import { useFocusTimer } from '../features/tasks/useFocusTimer'
import FitnessScreen from '../features/fitness/FitnessScreen'
import NutritionScreen from '../features/nutrition/NutritionScreen'
import AreaSettings from '../features/settings/AreaSettings'

const readHidden = (): string[] => {
  try { return JSON.parse(localStorage.getItem('hiddenAreas') || '[]') } catch { return [] }
}

export default function App() {
  const [view, setView] = useState('today')
  const [done, setDone] = useState(initiallyDone)
  const [extra, setExtra] = useState<Partial<Record<ListId, Entry[]>>>({})
  const [goals, setGoals] = useState<string[]>([])
  const [hidden, setHidden] = useState(readHidden)
  const [settings, setSettings] = useState(false)
  const timer = useFocusTimer()
  const touch = useRef([0, 0])
  const order = viewOrder(hidden)

  const store: Store = {
    list: id => [...lists[id], ...(extra[id] || [])],
    done,
    toggle: title => setDone(d => d.includes(title) ? d.filter(x => x !== title) : [...d, title]),
    add: (id, title) => {
      const exists = (Object.keys(lists) as ListId[]).some(k => store.list(k).some(e => e.title === title))
      if (!exists) setExtra(x => ({ ...x, [id]: [...(x[id] || []), { title, detail: 'Nuevo' }] }))
    },
  }

  useEffect(() => { window.scrollTo(0, 0) }, [view])
  useEffect(() => { try { localStorage.setItem('hiddenAreas', JSON.stringify(hidden)) } catch { /* sin almacenamiento */ } }, [hidden])
  useEffect(() => { if (!order.includes(view)) setView('today') }, [order, view])

  const screens: Record<string, () => ReactNode> = {
    today: () => <TodayScreen store={store} hidden={hidden} goTo={setView} />,
    goals: () => <GoalsScreen added={goals} onAdd={t => setGoals(g => [...g, t])} />,
    habits: () => <HabitsScreen store={store} />,
    tasks: () => <TasksScreen store={store} timer={timer} />,
    fitness: () => <FitnessScreen store={store} />,
    nutrition: () => <NutritionScreen />,
  }

  return <>
    <div className="barra-top">
      <button className="marca" onClick={() => setView('today')}><span>N</span>NEWYU</button>
      <button className="cuadro" aria-label="Configurar áreas" onClick={() => setSettings(true)}><Icon name="tune" /></button>
    </div>
    <main onTouchStart={e => { touch.current = [e.touches[0].clientX, e.touches[0].clientY] }} onTouchEnd={e => {
      const dx = e.changedTouches[0].clientX - touch.current[0], dy = e.changedTouches[0].clientY - touch.current[1]
      const next = order[order.indexOf(view) - Math.sign(dx)]
      if (Math.abs(dx) > 70 && Math.abs(dx) > 2 * Math.abs(dy) && next) setView(next)
    }}>
      {view !== 'today' && <h1>{groupTitle(view)}</h1>}
      <AreaSelector view={view} setView={setView} hidden={hidden} />
      <div key={view} className="contenido">{screens[view]?.()}</div>
      <small className="nota">Datos de ejemplo</small>
    </main>
    <NavBar view={view} setView={setView} hidden={hidden} />
    {settings && <AreaSettings hidden={hidden} onClose={() => setSettings(false)} onToggle={id => setHidden(h => h.includes(id) ? h.filter(x => x !== id) : [...h, id])} />}
  </>
}