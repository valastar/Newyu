import { useCallback, useEffect, useState } from 'react'
import App from '../../app/App'
import { supabase } from '../../shared/supabase'
import Onboarding from './Onboarding'

type Profile = { name: string; onboarded: boolean }

export default function Gate({ userId }: { userId: string }) {
  const [profile, setProfile] = useState<Profile>()
  const [failed, setFailed] = useState(false)
  const load = useCallback(async () => {
    setFailed(false)
    const { data, error } = await supabase.from('profiles').select('name,onboarded').eq('id', userId).single()
    if (error) setFailed(true)
    else setProfile(data)
  }, [userId])
  useEffect(() => { load() }, [load])

  if (failed) return <main>
    <p role="alert">No se pudo cargar tu perfil.</p>
    <button className="primario" onClick={load}>Reintentar</button>
    <button className="enlace" onClick={() => supabase.auth.signOut({ scope: 'local' })}>Cerrar sesión</button>
  </main>
  if (!profile) return <main><p role="status">Cargando…</p></main>
  if (!profile.onboarded) return <Onboarding initialName={profile.name} onDone={() => setProfile({ ...profile, onboarded: true })} />
  return <App />
}