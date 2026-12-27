import { countDone, type Store } from '../../shared/state'
import { Card, Checklist } from '../../shared/components'

export default function FitnessScreen({ store }: { store: Store }) {
  const { done, total } = countDone(store, 'fitness')
  return <>
    <div className="dos"><Card title="Pasos de hoy" sub="Meta 10,000" value="8,420" /><Card title="Sesiones" sub="Esta semana" value="3 / 4" /></div>
    <div className="titulo"><h2>Fuerza: torso</h2><code>{done}/{total}</code></div>
    <Checklist entries={store.list('fitness')} store={store} />
  </>
}