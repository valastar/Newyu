import { AddForm, Card } from '../../shared/components'
import Row from '../../shared/Row'
import type { Actions, Data } from '../data/useData'
import type { FocusTimer } from './useFocusTimer'

export default function TasksScreen({ data, actions, timer }: { data: Data; actions: Actions; timer: FocusTimer }) {
  const { seconds, running, toggle, reset } = timer
  return <>
    <Card title="Bloque de enfoque" value={`${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`}>
      <button className="primario" onClick={toggle}>{running ? 'Pausar' : seconds < 1500 ? 'Continuar' : 'Iniciar enfoque'}</button>
      {seconds < 1500 && <button className="enlace" onClick={reset}>Reiniciar</button>}
    </Card>
    <h2>Tareas</h2>
    {data.tasks.length === 0 && <p>No tienes tareas pendientes.</p>}
    {data.tasks.map(t => <Row key={t.id} title={t.title} checked={!!t.done_on} onToggle={() => actions.toggleTask(t)} onDelete={() => actions.remove('tasks', t.id, t.title)} />)}
    <AddForm label="Nueva tarea" onAdd={t => actions.addTask(t.slice(0, 120))} />
  </>
}
