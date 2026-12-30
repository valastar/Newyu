import { useEffect, useState } from 'react'
import { supabase } from '../../shared/supabase'

const AREAS = [['goals', 'Objetivos'], ['habits', 'Hábitos'], ['tasks', 'Tareas'], ['fitness', 'Fitness'], ['nutrition', 'Alimentación']]

type Props = { hidden: string[]; onToggle: (id: string) => void; onClose: () => void }

export default function AreaSettings({ hidden, onToggle, onClose }: Props) {
  const [error, setError] = useState('')
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [onClose])
  const signOut = async () => {
    const { error } = await supabase.auth.signOut({ scope: 'local' })
    if (error) setError('No se pudo cerrar la sesión. Intenta de nuevo.')
  }
  return (
    <div className="fondo" onClick={onClose}>
      <div className="hoja" role="dialog" aria-label="Configurar áreas" onClick={e => e.stopPropagation()}>
        <h2>Configurar áreas</h2>
        {AREAS.map(([id, name]) => <label key={id} className="card fila"><span className="crece">{name}</span><input type="checkbox" role="switch" checked={!hidden.includes(id)} onChange={() => onToggle(id)} /></label>)}
        <button className="primario" onClick={onClose}>Listo</button>
        <button className="enlace" onClick={signOut}>Cerrar sesión</button>
        {error && <p role="alert">{error}</p>}
      </div>
    </div>
  )
}
