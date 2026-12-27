import type { Store } from '../../shared/state'
import { AddForm, Card, Checklist } from '../../shared/components'
import type { FocusTimer } from './useFocusTimer'

export default function TasksScreen({ store, timer }: { store: Store; timer: FocusTimer }) {
  const { seconds, running, toggle, reset } = timer
  return <>
    <Card title="Bloque de enfoque" sub="Cerrar presentación Q1" value={`${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`}>
      <button className="primario" onClick={toggle}>{running ? 'Pausar' : seconds < 1500 ? 'Continuar' : 'Iniciar enfoque'}</button>
      {seconds < 1500 && <button className="enlace" onClick={reset}>Reiniciar</button>}
    </Card>
    <h2>Tareas de hoy</h2>
    <Checklist entries={store.list('tasks')} store={store} />
    <AddForm label="Nueva tarea" onAdd={t => store.add('tasks', t)} />
  </>
}