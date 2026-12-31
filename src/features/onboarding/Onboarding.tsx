import { useState, type CSSProperties, type FormEvent } from 'react'
import { supabase } from '../../shared/supabase'
import { Icon } from '../../shared/components'
import type { Habit } from '../data/useData'
import './onboarding.css'

type Moment = Habit['moment']
type Draft = { title: string; moment: Moment }

const MOMENTS: { id: Moment; label: string; icon: string; habits: string[] }[] = [
  { id: 'morning', label: 'Mañana', icon: 'wb_sunny', habits: ['Tomar un vaso de agua', 'Estirar 5 minutos', 'Planear 3 tareas'] },
  { id: 'afternoon', label: 'Tarde', icon: 'partly_cloudy_day', habits: ['Caminar 20 minutos', 'Ordenar mi espacio', 'Anotar mis gastos'] },
  { id: 'night', label: 'Noche', icon: 'bedtime', habits: ['Preparar ropa y agenda', 'Sin pantallas antes de dormir', 'Leer 10 minutos'] },
]
const OTHER = 'Otro'
// Icono y hábitos que se sugieren primero según el objetivo
const GOALS: Record<string, { icon: string; first: string[] }> = {
  'Dormir mejor': { icon: 'bedtime', first: ['Sin pantallas antes de dormir'] },
  'Hacer más ejercicio': { icon: 'fitness_center', first: ['Estirar 5 minutos', 'Caminar 20 minutos'] },
  'Leer más': { icon: 'menu_book', first: ['Leer 10 minutos'] },
  'Organizar mi día': { icon: 'calendar_month', first: ['Planear 3 tareas', 'Ordenar mi espacio'] },
  'Cuidar mis finanzas': { icon: 'savings', first: ['Anotar mis gastos'] },
  'Reducir el estrés': { icon: 'self_improvement', first: ['Respirar 5 minutos'] },
  [OTHER]: { icon: 'edit', first: [] },
}
// Sugerencia extra para un objetivo que no está en la lista base
const EXTRA: Record<string, Moment> = { 'Respirar 5 minutos': 'afternoon' }
const HEADS = [
  ['¿Cómo te llamas?', 'Así te saludaremos.'],
  ['¿Qué quieres lograr?', 'Elige uno para empezar.'],
  ['¿Quieres armar tu rutina del día?', 'Mañana, tarde y noche. Toma un momento.'],
  ['Tu mañana', 'Toca los hábitos que quieras.'],
  ['Tu tarde', 'Toca los hábitos que quieras.'],
  ['Tu noche', 'Toca los hábitos que quieras.'],
]

export default function Onboarding({ initialName, onDone }: { initialName: string; onDone: () => void }) {
  const [step, setStep] = useState(0)
  const [dir, setDir] = useState(1)
  const [name, setName] = useState(initialName)
  const [choice, setChoice] = useState('')
  const [custom, setCustom] = useState('')
  const [habits, setHabits] = useState<Draft[]>([])
  const [title, setTitle] = useState('')
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')
  const goal = (choice === OTHER ? custom : choice).trim()
  const routine = step >= 3
  const moment = routine ? MOMENTS[step - 3] : undefined
  const here = habits.filter(h => h.moment === moment?.id)
  const ready = step === 0 ? !!name.trim() : step === 1 ? !!goal : true
  const first = GOALS[choice]?.first ?? []
  const suggestions = moment
    ? [...moment.habits, ...first.filter(t => EXTRA[t] === moment.id)]
        .filter(t => !habits.some(h => h.title === t))
        .sort((a, b) => Number(first.includes(b)) - Number(first.includes(a)))
    : []

  const go = (d: number) => { setDir(d); setError(''); setTitle(''); setStep(step + d) }

  const add = (text: string) => {
    const t = text.trim()
    if (moment && t && here.length < 5 && !habits.some(h => h.title === t)) setHabits([...habits, { title: t, moment: moment.id }])
    setTitle('')
  }

  const save = async (mode: 'skip' | 'later' | 'all') => {
    setBusy(true); setError('')
    const { error } = await supabase.rpc('finish_onboarding', { p_name: name, p_goal: mode === 'skip' ? '' : goal, p_habits: mode === 'all' ? habits : [] })
    if (error) { setBusy(false); setError('No se pudo guardar. Revisa tu conexión e intenta de nuevo.'); return }
    if (mode !== 'all') { onDone(); return }
    setDone(true)
    setTimeout(onDone, 1200)
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!ready || busy) return
    if (step < 5) go(1)
    else save('all')
  }

  if (done) return (
    <main className="inicio listo" role="status">
      <span className="exito"><Icon name="check" /></span>
      <h1>Todo listo, {name.trim()}</h1>
    </main>
  )

  return (
    <main className="inicio">
      <div className="pasos" role="progressbar" aria-label={routine ? 'Avance de la rutina' : 'Avance del inicio'} aria-valuemin={1} aria-valuemax={3} aria-valuenow={(step % 3) + 1}>
        {[0, 1, 2].map(i => <span key={i} className={i <= step % 3 ? 'activo' : ''} />)}
      </div>
      <div className="titulo">
        <small>{routine ? 'Rutina' : 'Paso'} {(step % 3) + 1} de 3</small>
        {step < 2 && <button type="button" className="enlace" disabled={busy} onClick={() => save('skip')}>Omitir</button>}
      </div>

      <form onSubmit={submit}>
        <div key={step} className="paso" style={{ '--d': `${dir * 24}px` } as CSSProperties}>
          <div>{moment && <Icon name={moment.icon} />}<h1>{HEADS[step][0]}</h1><p>{HEADS[step][1]}</p></div>

          {step === 0 && <input aria-label="Tu nombre" placeholder="Tu nombre" autoComplete="name" maxLength={60} value={name} onChange={e => setName(e.target.value)} />}

          {step === 1 && <>
            {Object.entries(GOALS).map(([g, { icon }]) => (
              <button type="button" key={g} className="opcion" aria-pressed={choice === g} onClick={() => setChoice(g)}>
                <Icon name={icon} /><span className="crece">{g}</span>{choice === g && <Icon name="check" />}
              </button>
            ))}
            {choice === OTHER && <input className="aparece" autoFocus aria-label="Escribe tu objetivo" placeholder="Escribe tu objetivo" maxLength={120} value={custom} onChange={e => setCustom(e.target.value)} />}
          </>}

          {moment && <>
            {here.length < 5 && <>
              {suggestions.map(t => <button type="button" key={t} className="opcion" onClick={() => add(t)}><Icon name="add" /><span className="crece">{t}</span></button>)}
              <div className="propio">
                <input aria-label="Otro hábito" placeholder="Otro hábito" maxLength={120} value={title} onChange={e => setTitle(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); add(title) } }} />
                <button type="button" className="enlace" disabled={!title.trim()} onClick={() => add(title)}>Agregar</button>
              </div>
            </>}
            {here.map(h => (
              <button type="button" key={h.title} className="opcion elegida aparece" aria-label={`Quitar ${h.title}`} onClick={() => setHabits(habits.filter(x => x !== h))}>
                <Icon name="check_circle" /><span className="crece">{h.title}</span><Icon name="close" />
              </button>
            ))}
          </>}
        </div>

        <div className="acciones">
          {error && <p role="alert">{error}</p>}
          <div>
            {step > 0 && <button type="button" className="atras" aria-label="Atrás" disabled={busy} onClick={() => go(-1)}><Icon name="arrow_back" /></button>}
            <button className="primario" disabled={!ready || busy}>
              {busy ? 'Guardando…' : step === 2 ? 'Sí, armarla' : step === 5 ? 'Empezar' : routine && here.length === 0 ? 'Saltar' : 'Continuar'}
            </button>
          </div>
          {step === 2 && <button type="button" className="enlace mas-tarde" disabled={busy} onClick={() => save('later')}>Más tarde</button>}
        </div>
      </form>
    </main>
  )
}