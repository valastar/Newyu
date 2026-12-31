import { useEffect, useRef, useState, type ReactNode } from 'react'
import { AreaSelector, NavBar, groupTitle, viewOrder } from './Navigation'
import { useData, type Data } from '../features/data/useData'
import { Icon } from '../shared/components'
import TodayScreen from '../features/today/TodayScreen'
import GoalsScreen from '../features/goals/GoalsScreen'
import HabitsScreen from '../features/habits/HabitsScreen'
import TasksScreen from '../features/tasks/TasksScreen'
import { useFocusTimer } from '../features/tasks/useFocusTimer'
import AreaSettings from '../features/settings/AreaSettings'

const readHidden = (): string[] => {
  try { return JSON.parse(localStorage.getItem('hiddenAreas') || '[]') } catch { return [] }
}

export default function App() {
  const [view, setView] = useState('today')
  const [hidden, setHidden] = useState(readHidden)
  const [settings, setSettings] = useState(false)
  const actions = useData()
  const { data, error, retry } = actions
  const timer = useFocusTimer()
  const touch = useRef([0, 0])
  const order = viewOrder(hidden)

  useEffect(() => { window.scrollTo(0, 0) }, [view])
  useEffect(() => { try { localStorage.setItem('hiddenAreas', JSON.stringify(hidden)) } catch { /* sin almacenamiento */ } }, [hidden])
  useEffect(() => { if (!order.includes(view)) setView('today') }, [order, view])

  const screens: Record<string, (d: Data) => ReactNode> = {
    today: d => <TodayScreen data={d} actions={actions} hidden={hidden} goTo={setView} />,
    goals: d => <GoalsScreen data={d} actions={actions} />,
    habits: d => <HabitsScreen data={d} actions={actions} />,
    tasks: d => <TasksScreen data={d} actions={actions} timer={timer} />,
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
      {error && <div className="card" role="alert"><p>{error}</p><button className="enlace" onClick={retry}>Reintentar</button></div>}
      {data ? <div key={view} className="contenido">{screens[view]?.(data)}</div> : !error && <p role="status">Cargando…</p>}
    </main>
    <NavBar view={view} setView={setView} hidden={hidden} />
    {settings && <AreaSettings hidden={hidden} onClose={() => setSettings(false)} onToggle={id => setHidden(h => h.includes(id) ? h.filter(x => x !== id) : [...h, id])} />}
  </>
}
