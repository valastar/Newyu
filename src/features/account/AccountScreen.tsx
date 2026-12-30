import { useState, type CSSProperties, type FormEvent } from 'react'
import type { AuthError } from '@supabase/supabase-js'
import { supabase } from '../../shared/supabase'
import './account.css'

type Mode = 'login' | 'signup'

const MESSAGES: Record<string, string> = {
  invalid_credentials: 'El correo o la contraseña no coinciden.',
  user_already_exists: 'Ese correo ya tiene cuenta. Elige “Iniciar sesión”.',
  weak_password: 'Usa una contraseña más segura.',
  email_not_confirmed: 'Confirma tu correo antes de entrar.',
  email_address_invalid: 'Revisa que el correo esté bien escrito.',
  email_address_not_authorized: 'Todavía no se puede enviar correo a esa dirección.',
  over_email_send_rate_limit: 'Se enviaron demasiados correos. Intenta más tarde.',
  over_request_rate_limit: 'Demasiados intentos. Espera unos minutos.',
}

const explain = (e: AuthError) =>
  e.name === 'AuthRetryableFetchError'
    ? 'No hay conexión. Revisa tu internet e intenta de nuevo.'
    : MESSAGES[e.code ?? ''] ?? 'No se pudo completar. Intenta de nuevo.'

export default function AccountScreen() {
  const [mode, setMode] = useState<Mode>('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)
  const signup = mode === 'signup'

  const change = (next: Mode) => { setMode(next); setError(''); setNotice('') }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setError(''); setNotice('')
    if (signup && !name.trim()) { setError('Escribe tu nombre.'); return }
    setBusy(true)
    const { data, error } = signup
      ? await supabase.auth.signUp({ email: email.trim(), password, options: { data: { name: name.trim() } } })
      : await supabase.auth.signInWithPassword({ email: email.trim(), password })
    setBusy(false)
    if (error) setError(`${error.status} ${error.code}: ${error.message}`)
    else if (!data.session) setNotice('Revisa tu correo para confirmar la cuenta.')
  }

  return (
    <main className="cuenta">
      <header>
        <span className="logo" aria-hidden="true">N</span>
        <h1>NEWYU</h1>
        <p>Nuevo año, nueva versión de ti</p>
      </header>

      <div className="selector" style={{ '--i': signup ? 1 : 0, '--n': 2 } as CSSProperties}>
        <span className="pulgar" />
        <button type="button" aria-pressed={!signup} disabled={busy} onClick={() => change('login')}>Iniciar sesión</button>
        <button type="button" aria-pressed={signup} disabled={busy} onClick={() => change('signup')}>Crear cuenta</button>
      </div>

      <form onSubmit={submit}>
        {signup && <label>Nombre<input autoComplete="name" maxLength={60} required value={name} onChange={e => setName(e.target.value)} /></label>}
        <label>Correo<input type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} /></label>
        <label>Contraseña
          <input type="password" autoComplete={signup ? 'new-password' : 'current-password'} required minLength={signup ? 8 : undefined} value={password} onChange={e => setPassword(e.target.value)} />
          {signup && <small>Mínimo 8 caracteres</small>}
        </label>
        {error && <p className="error" role="alert">{error}</p>}
        {notice && <p role="status">{notice}</p>}
        <button className="primario" disabled={busy}>{busy ? 'Un momento…' : signup ? 'Crear cuenta' : 'Entrar'}</button>
      </form>
    </main>
  )
}
