import { AddForm, Card, ProgressBar } from '../../shared/components'

const sample = [
  { title: 'Correr 10K sin pausas', value: '8.2 / 10 km', percent: 82 },
  { title: 'Leer 12 libros en el año', value: '10 / 12', percent: 83 },
  { title: 'Fondo de emergencia 6 meses', value: '40%', percent: 40 },
]

export default function GoalsScreen({ added, onAdd }: { added: string[]; onAdd: (title: string) => void }) {
  const goals = [...sample, ...added.map(title => ({ title, value: '0%', percent: 0 }))]
  return <>
    <h2>Metas en curso</h2>
    {goals.map(g => <Card key={g.title} title={g.title} value={g.value}><ProgressBar label={g.title} value={g.percent} /></Card>)}
    <AddForm label="Nuevo objetivo" onAdd={t => { if (!goals.some(g => g.title === t)) onAdd(t) }} />
  </>
}