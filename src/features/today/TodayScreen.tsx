import { countDone, type Store } from '../../shared/state'
import { Card, Checklist, Icon, ProgressBar } from '../../shared/components'

type Props = { store: Store; hidden: string[]; goTo: (view: string) => void }

export default function TodayScreen({ store, hidden, goTo }: Props) {
  const show = (id: string) => !hidden.includes(id)
  const habits = show('habits') ? [...store.list('morning'), ...store.list('night')] : []
  const tasks = show('tasks') ? store.list('tasks') : []
  const all = [...habits, ...tasks]
  const done = all.filter(e => store.done.includes(e.title)).length
  const pending = (l: typeof all) => l.filter(e => !store.done.includes(e.title))
  const workout = countDone(store, 'fitness')

  return <>
    <div><small>{new Date().toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' })}</small><h1>Hoy</h1></div>
    <Card title="Tu avance" value={`${done} de ${all.length}`}><ProgressBar label="Avance de hoy" value={done} max={all.length} /></Card>
    {all.length > 0 && done === all.length && <p className="card">Todo listo por hoy.</p>}
    {pending(habits).length > 0 && <><h2>Hábitos pendientes</h2><Checklist entries={pending(habits)} store={store} /></>}
    {pending(tasks).length > 0 && <><h2>Tareas</h2><Checklist entries={pending(tasks)} store={store} /></>}
    {show('fitness') && <>
      <h2>Salud</h2>
      <button className="card fila" onClick={() => goTo('fitness')}>
        <span className="icono"><Icon name="fitness_center" /></span>
        <span className="crece"><strong>Entreno: fuerza de torso</strong><small>{workout.done} de {workout.total} ejercicios</small></span>
        <Icon name="chevron_right" />
      </button>
    </>}
  </>
}