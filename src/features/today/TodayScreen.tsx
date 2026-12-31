import { Card, ProgressBar } from '../../shared/components'
import Row from '../../shared/Row'
import { dayKey, type Actions, type Data } from '../data/useData'

type Props = { data: Data; actions: Actions; hidden: string[]; goTo: (view: string) => void }

export default function TodayScreen({ data, actions, hidden, goTo }: Props) {
  const habits = hidden.includes('habits') ? [] : data.habits
  const tasks = hidden.includes('tasks') ? [] : data.tasks
  const done = new Set(data.logs.filter(l => l.day === dayKey()).map(l => l.habit_id))
  const total = habits.length + tasks.length
  const count = habits.filter(h => done.has(h.id)).length + tasks.filter(t => t.done_on).length
  const pendingHabits = habits.filter(h => !done.has(h.id))
  const pendingTasks = tasks.filter(t => !t.done_on)

  return <>
    <div><small>{new Date().toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' })}</small><h1>Hoy</h1></div>
    {total === 0
      ? <Card title="Aún no tienes nada para hoy" sub="Agrega tu primer hábito.">
          {!hidden.includes('habits') && <button className="primario" onClick={() => goTo('habits')}>Crear hábito</button>}
        </Card>
      : <Card title="Tu avance" value={`${count} de ${total}`}><ProgressBar label="Avance de hoy" value={count} max={total} /></Card>}
    {total > 0 && count === total && <p className="card">Todo listo por hoy.</p>}
    {pendingHabits.length > 0 && <><h2>Hábitos pendientes</h2>{pendingHabits.map(h => <Row key={h.id} title={h.title} checked={false} onToggle={() => actions.toggleHabit(h.id, false)} />)}</>}
    {pendingTasks.length > 0 && <><h2>Tareas</h2>{pendingTasks.map(t => <Row key={t.id} title={t.title} checked={false} onToggle={() => actions.toggleTask(t)} />)}</>}
  </>
}
