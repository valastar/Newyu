import { useState } from 'react'
import { AddForm, Card, ProgressBar } from '../../shared/components'
import Row from '../../shared/Row'
import { dayKey, streak, type Actions, type Data, type Habit } from '../data/useData'

export default function HabitsScreen({ data, actions }: { data: Data; actions: Actions }) {
  const [moment, setMoment] = useState<Habit['moment']>('morning')
  const done = new Set(data.logs.filter(l => l.day === dayKey()).map(l => l.habit_id))
  const days = streak(data.logs)
  return <>
    <Card title="Racha actual" sub={`${done.size} de ${data.habits.length} hábitos hoy`} value={days === 1 ? '1 día' : `${days} días`}>
      <ProgressBar label="Hábitos de hoy" value={done.size} max={data.habits.length} />
    </Card>
    {data.habits.length === 0 && <p>Aún no tienes hábitos. Agrega el primero.</p>}
    {(['morning', 'afternoon', 'night'] as const).map(m => {
      const list = data.habits.filter(h => h.moment === m)
      return list.length > 0 && <div key={m} className="contenido">
        <h2>{{ morning: 'Mañana', afternoon: 'Tarde', night: 'Noche' }[m]}</h2>
        {list.map(h => <Row key={h.id} title={h.title} checked={done.has(h.id)} onToggle={() => actions.toggleHabit(h.id, done.has(h.id))} onDelete={() => actions.remove('habits', h.id, h.title)} />)}
      </div>
    })}
    <AddForm label="Nuevo hábito" onAdd={t => actions.addHabit(t.slice(0, 120), moment)}>
      <select style={{ minHeight: 44, borderRadius: 10 }} aria-label="Momento del día" value={moment} onChange={e => setMoment(e.target.value as Habit['moment'])}>
        <option value="morning">Mañana</option>
        <option value="afternoon">Tarde</option>
        <option value="night">Noche</option>
      </select>
    </AddForm>
  </>
}
