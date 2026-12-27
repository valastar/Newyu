import { Card, ProgressBar } from '../../shared/components'

// Oculta por el momento: no aparece en la navegación
const week = [68, 75, 82, 79, 90, 86, 84]
const areas = [['Hábitos y disciplina', 91], ['Fitness', 82], ['Tareas', 79], ['Alimentación', 76]] as const

export default function ProgressScreen() {
  return <>
    <Card title="Índice semanal" sub="Promedio de tus áreas" value="84/100">
      <div className="barras">{week.map((h, i) => <div key={i}><span style={{ height: `${h}%` }} /><small>{'LMXJVSD'[i]}</small></div>)}</div>
    </Card>
    <h2>Rendimiento por área</h2>
    {areas.map(([t, p]) => <Card key={t} title={t} value={`${p}%`}><ProgressBar label={t} value={p} /></Card>)}
  </>
}