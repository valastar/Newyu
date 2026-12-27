import { useState } from 'react'
import { countDone, type Store } from '../../shared/state'
import { AddForm, Card, Checklist, ProgressBar } from '../../shared/components'

export default function HabitsScreen({ store }: { store: Store }) {
  const [moment, setMoment] = useState<'morning' | 'night'>('morning')
  const { done, total } = countDone(store, 'morning', 'night')
  return <>
    <Card title="Racha actual" sub={`${done} de ${total} hábitos hoy`} value="14 días"><ProgressBar label="Hábitos de hoy" value={done} max={total} /></Card>
    <h2>Mañana</h2><Checklist entries={store.list('morning')} store={store} />
    <h2>Noche</h2><Checklist entries={store.list('night')} store={store} />
    <AddForm label="Nuevo hábito" onAdd={t => store.add(moment, t)}>
      <select style={{ minHeight: 44, borderRadius: 10 }} aria-label="Momento del día" value={moment} onChange={e => setMoment(e.target.value as 'morning' | 'night')}>
        <option value="morning">Mañana</option>
        <option value="night">Noche</option>
      </select>
    </AddForm>
  </>
}