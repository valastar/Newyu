import { useEffect, useRef, useState, type ReactNode } from 'react'

const AREAS = [
  ['habitos', 'check_circle', 'Hábitos', 'Hábitos y disciplina', 'Construir consistencia'],
  ['productividad', 'bolt', 'Productividad', 'Productividad', 'Organizar tareas y tiempo'],
  ['objetivos', 'flag', 'Objetivos', 'Objetivos', 'Desarrollo personal'],
  ['rutinas', 'repeat', 'Rutinas', 'Rutinas', 'Estilo de vida'],
  ['fitness', 'fitness_center', 'Fitness', 'Fitness', 'Actividad física'],
  ['alimentacion', 'restaurant', 'Alimentación', 'Alimentación', 'Nutrición'],
  ['seguimiento', 'bar_chart', 'Seguimiento', 'Seguimiento', 'Medir progreso'],
]
type Fila = [string, string, string?]
const LISTAS: Record<string, Fila[]> = {
  habitos: [['Lectura técnica 20 min', 'Mañana'], ['Sin pantallas tras 22:30', 'Noche'], ['Meditación 10 min', 'Antes de dormir'], ['Diario de cierre', '3 líneas del día']],
  productividad: [['Revisar presupuesto mensual', '17:00 · 30 min · Prioridad alta'], ['Confirmar cita médica', '18:30 · 10 min · Personal']],
  manana: [['Hidratación y luz solar', '06:30', '10 min'], ['Movilidad y lectura', '06:40', '35 min']],
  noche: [['Preparar ropa y agenda', '21:30', '10 min'], ['Modo descanso y té', '21:40', '5 min'], ['Meditación guiada', '21:45', '10 min']],
  fitness: [['Press inclinado', 'Mancuernas', '4 × 10'], ['Remo con barra', 'Espalda', '4 × 10'], ['Dominadas asistidas', 'Espalda', '3 × 8']],
}
const Icono = ({ n }: { n: string }) => <span className="material-symbols-outlined" aria-hidden="true">{n}</span>
const Card = ({ titulo, sub, valor, children }: { titulo: string; sub?: string; valor?: string; children?: ReactNode }) => (
  <article className="card"><header><div><h3>{titulo}</h3>{sub && <small>{sub}</small>}</div>{valor && <b>{valor}</b>}</header>{children}</article>
)
const Barra = ({ v }: { v: number }) => <progress value={v} max={100} />
const Datos = ({ d }: { d: [string, string][] }) => <div className="datos">{d.map(([v, t]) => <div key={t}><b>{v}</b><small>{t}</small></div>)}</div>

export default function App() {
  const [vista, setVista] = useState('inicio')
  const [hechos, setHechos] = useState<string[]>(['Lectura técnica 20 min', 'Sin pantallas tras 22:30', 'Hidratación y luz solar', 'Movilidad y lectura'])
  const [extra, setExtra] = useState<Record<string, Fila[]>>({})
  const [ocultas, setOcultas] = useState<string[]>(() => { try { return JSON.parse(localStorage.getItem('ocultas') || '[]') } catch { return [] } })
  const [config, setConfig] = useState(false)
  const [texto, setTexto] = useState('')
  const [reloj, setReloj] = useState(1500)
  const [corre, setCorre] = useState(false)
  const [pill, setPill] = useState({ left: 0, width: 0 })
  const nav = useRef<HTMLElement>(null)
  const toque = useRef([0, 0])

  const visibles = AREAS.filter(a => !ocultas.includes(a[0]))
  const orden = ['inicio', ...visibles.map(a => a[0])]
  const area = AREAS.find(a => a[0] === vista)
  const lista = (k: string) => [...(LISTAS[k] || []), ...(extra[k] || [])]
  const cuenta = (k: string) => `${lista(k).filter(f => hechos.includes(f[0])).length}/${lista(k).length}`

  useEffect(() => {
    const el = nav.current?.querySelector<HTMLElement>('[aria-current]')
    if (el) { setPill({ left: el.offsetLeft, width: el.offsetWidth }); el.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }) }
    window.scrollTo(0, 0); setTexto('')
  }, [vista, ocultas])
  useEffect(() => {
    if (!corre) return
    const t = setInterval(() => setReloj(s => Math.max(0, s - 1)), 1000)
    return () => clearInterval(t)
  }, [corre])
  useEffect(() => { try { localStorage.setItem('ocultas', JSON.stringify(ocultas)) } catch { /* sin almacenamiento */ } }, [ocultas])

  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setConfig(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [])
  const marcar = (id: string) => setHechos(h => h.includes(id) ? h.filter(x => x !== id) : [...h, id])
  const filas = (k: string) => lista(k).map(([t, s, v]) => (
    <button key={t} className="card fila" aria-pressed={hechos.includes(t)} onClick={() => marcar(t)}>
      <span className="check">{hechos.includes(t) && <Icono n="check" />}</span>
      <span className="crece"><strong>{t}</strong><small>{s}</small></span>
      {v && <code>{v}</code>}
    </button>
  ))
  const nuevo = (k: string, etiqueta: string) => (
    <form onSubmit={e => { e.preventDefault(); const t = texto.trim(); if (t && !lista(k).some(f => f[0] === t)) { setExtra(x => ({ ...x, [k]: [...(x[k] || []), [t, 'Nuevo']] })); setTexto('') } }}>
      <input aria-label={etiqueta} placeholder={etiqueta} value={texto} onChange={e => setTexto(e.target.value)} />
      <button className="primario" disabled={!texto.trim()}>Agregar</button>
    </form>
  )
  const total = ['habitos', 'productividad'].flatMap(lista)
  const pulso = Math.round(100 * total.filter(f => hechos.includes(f[0])).length / total.length)

  const pendientes = ['habitos', 'productividad'].filter(k => !ocultas.includes(k)).flatMap(k => lista(k).map(f => [...f, k])).filter(f => !hechos.includes(f[0]!)) as string[][]
  const hoy = (new Date().getDay() + 6) % 7
  const estado = (id: string) => ({ habitos: `${cuenta('habitos')} hoy`, productividad: `${cuenta('productividad')} tareas`, rutinas: `${cuenta('noche')} en la noche`, fitness: `${cuenta('fitness')} ejercicios` } as Record<string, string>)[id]

  const pantallas: Record<string, () => ReactNode> = {
    inicio: () => <>
      <h1>Hola</h1>
      <Card titulo="Pulso general de hoy" valor={`${pulso}%`}><Barra v={pulso} /><Datos d={[[cuenta('habitos'), 'Hábitos'], [cuenta('productividad'), 'Tareas'], [`${visibles.length}/7`, 'Áreas activas']]} /></Card>
      <h2>Sigue en tu día</h2>
      {pendientes.length === 0 && <p className="card">Todo listo por hoy.</p>}
      {pendientes.slice(0, 3).map(([t, sub, , k]) => <button key={t} className="card fila" aria-pressed="false" onClick={() => marcar(t)}><span className="check" /><span className="crece"><strong>{t}</strong><small>{sub || k}</small></span></button>)}
      <div className="titulo"><h2>Tus áreas</h2><button className="enlace" onClick={() => setConfig(true)}>Personalizar</button></div>
      {visibles.map(([id, ic, , nombre, sub]) => <button key={id} className="card fila" onClick={() => setVista(id)}><span className="icono"><Icono n={ic} /></span><span className="crece"><strong>{nombre}</strong><small>{estado(id) || sub}</small></span><Icono n="chevron_right" /></button>)}
    </>,
    habitos: () => <>
      <Card titulo="Racha actual" sub={`${cuenta('habitos')} hábitos hoy`} valor="14 días"><div className="semana">{[...'LMXJVSD'].map((d, i) => <div key={d}><small>{d}</small><span className={i < hoy ? 'lleno' : i === hoy ? 'hoy' : 'futuro'}>{i < hoy && <Icono n="check" />}</span></div>)}</div></Card>
      <h2>Hábitos de hoy</h2>{filas('habitos')}{nuevo('habitos', 'Nuevo hábito')}
    </>,
    productividad: () => <>
      <Card titulo="Bloque de enfoque" sub="Cerrar presentación Q1" valor={`${Math.floor(reloj / 60)}:${String(reloj % 60).padStart(2, '0')}`}><button className="primario" onClick={() => setCorre(c => !c)}>{corre ? 'Pausar' : reloj < 1500 ? 'Continuar' : 'Iniciar enfoque'}</button>{reloj < 1500 && <button className="enlace" onClick={() => { setCorre(false); setReloj(1500) }}>Reiniciar</button>}</Card>
      <h2>Tareas de hoy</h2>{filas('productividad')}{nuevo('productividad', 'Nueva tarea')}
    </>,
    objetivos: () => <>
      <h2>Metas en curso</h2>
      {([['Correr 10K sin pausas', '8.2 / 10 km', 82], ['Leer 12 libros en el año', '10 / 12', 83], ['Fondo de emergencia 6 meses', '40%', 40]] as const).map(([t, v, p]) => <Card key={t} titulo={t} valor={v}><Barra v={p} /></Card>)}
      {(extra.objetivos || []).map(([t]) => <Card key={t} titulo={t} valor="0%"><Barra v={0} /></Card>)}
      {nuevo('objetivos', 'Nuevo objetivo')}
    </>,
    rutinas: () => <>
      <div className="titulo"><h2>Rutina de mañana</h2><code>{cuenta('manana')}</code></div>{filas('manana')}
      <div className="titulo"><h2>Rutina de noche</h2><code>{cuenta('noche')}</code></div>{filas('noche')}
    </>,
    fitness: () => <>
      <div className="dos"><Card titulo="Pasos de hoy" sub="Meta 10,000" valor="8,420" /><Card titulo="Sesiones" sub="Esta semana" valor="3 / 4" /></div>
      <div className="titulo"><h2>Fuerza: torso</h2><code>{cuenta('fitness')}</code></div>{filas('fitness')}
    </>,
    alimentacion: () => <>
      <Card titulo="Balance diario" sub="de 2,200 kcal" valor="1,680"><Barra v={76} /><Datos d={[['128 g', 'Proteína'], ['165 g', 'Carbohidratos'], ['2.1 L', 'Hidratación']]} /></Card>
      <h2>Comidas de hoy</h2>
      <Card titulo="Desayuno" sub="Avena, yogur griego y frutos rojos" valor="480 kcal" />
      <Card titulo="Almuerzo" sub="Salmón al horno, quinoa y espárragos" valor="740 kcal" />
      <Card titulo="Merienda" sub="Batido de proteína y almendras" valor="460 kcal" />
    </>,
    seguimiento: () => <>
      <Card titulo="Índice semanal" sub="Promedio de tus áreas" valor="84/100"><div className="barras">{[68, 75, 82, 79, 90, 86, 84].map((h, i) => <div key={i}><span style={{ height: `${h}%` }} /><small>{'LMXJVSD'[i]}</small></div>)}</div></Card>
      <h2>Rendimiento por área</h2>
      {([['Hábitos y disciplina', 91], ['Rutinas', 88], ['Fitness', 82], ['Productividad', 79], ['Alimentación', 76]] as const).map(([t, p]) => <Card key={t} titulo={t} valor={`${p}%`}><Barra v={p} /></Card>)}
    </>,
  }

  return <>
    <div className="barra-top"><button className="marca" onClick={() => setVista('inicio')}><span>N</span>NEWYU</button><button className="cuadro" aria-label="Configurar áreas" onClick={() => setConfig(true)}><Icono n="tune" /></button></div>
    <main key={vista} onTouchStart={e => { toque.current = [e.touches[0].clientX, e.touches[0].clientY] }} onTouchEnd={e => {
      const dx = e.changedTouches[0].clientX - toque.current[0], dy = e.changedTouches[0].clientY - toque.current[1]
      const destino = orden[orden.indexOf(vista) - Math.sign(dx)]
      if (Math.abs(dx) > 70 && Math.abs(dx) > 2 * Math.abs(dy) && destino) setVista(destino)
    }}>
      {area && <div><span className="sobre">{area[4]}</span><h1>{area[3]}</h1></div>}
      {(vista === 'habitos' || vista === 'productividad') && <progress aria-label="Avance de hoy" value={lista(vista).filter(f => hechos.includes(f[0])).length} max={lista(vista).length} />}
      {pantallas[vista]()}
      <small className="nota">Datos de ejemplo</small>
    </main>
    <nav ref={nav} aria-label="Principal">
      <span className="pill" style={pill} />
      {[['inicio', 'home', 'Inicio'], ...visibles].map(([id, ic, n]) => <button key={id} aria-current={vista === id ? 'page' : undefined} onClick={() => setVista(id)}><Icono n={ic} />{n}</button>)}
    </nav>
    {config && <div className="fondo" onClick={() => setConfig(false)}><div className="hoja" role="dialog" aria-label="Configurar áreas" onClick={e => e.stopPropagation()}>
      <h2>Configurar áreas</h2>
      {AREAS.map(([id, , , nombre]) => <label key={id} className="card fila"><span className="crece">{nombre}</span><input type="checkbox" role="switch" checked={!ocultas.includes(id)} onChange={() => setOcultas(o => o.includes(id) ? o.filter(x => x !== id) : [...o, id])} /></label>)}
      <button className="primario" onClick={() => setConfig(false)}>Listo</button>
    </div></div>}
  </>
}
