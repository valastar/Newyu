import { AddForm, Card, ProgressBar } from '../../shared/components'
import type { Actions, Data } from '../data/useData'

export default function GoalsScreen({ data, actions }: { data: Data; actions: Actions }) {
  return <>
    <h2>Metas en curso</h2>
    {data.goals.length === 0 && <p>Aún no tienes objetivos. Escribe el primero.</p>}
    {data.goals.map(g => (
      <Card key={g.id} title={g.title} value={`${g.progress}%`}>
        <ProgressBar label={g.title} value={g.progress} />
        <div className="titulo">
          <button className="enlace" disabled={g.progress === 0} onClick={() => actions.setProgress(g.id, g.progress - 10)}>−10%</button>
          <button className="enlace" disabled={g.progress === 100} onClick={() => actions.setProgress(g.id, g.progress + 10)}>+10%</button>
          <button className="enlace" onClick={() => actions.remove('goals', g.id, g.title)}>Borrar</button>
        </div>
      </Card>
    ))}
    <AddForm label="Nuevo objetivo" onAdd={t => actions.addGoal(t.slice(0, 120))} />
  </>
}
