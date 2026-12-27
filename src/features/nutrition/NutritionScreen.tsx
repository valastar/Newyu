import { Card, ProgressBar } from '../../shared/components'

const macros = [['128 g', 'Proteína'], ['165 g', 'Carbohidratos'], ['2.1 L', 'Hidratación']]
const meals = [
  ['Desayuno', 'Avena, yogur griego y frutos rojos', '480 kcal'],
  ['Almuerzo', 'Salmón al horno, quinoa y espárragos', '740 kcal'],
  ['Merienda', 'Batido de proteína y almendras', '460 kcal'],
]

export default function NutritionScreen() {
  return <>
    <Card title="Balance diario" sub="de 2,200 kcal" value="1,680">
      <ProgressBar label="Calorías del día" value={76} />
      <div className="datos">{macros.map(([v, t]) => <div key={t}><b>{v}</b><small>{t}</small></div>)}</div>
    </Card>
    <h2>Comidas de hoy</h2>
    {meals.map(([title, sub, value]) => <Card key={title} title={title} sub={sub} value={value} />)}
  </>
}