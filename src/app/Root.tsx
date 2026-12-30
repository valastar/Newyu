import App from './App'
import AccountScreen from '../features/account/AccountScreen'
import { useSession } from '../features/account/useSession'

export default function Root() {
  const session = useSession()
  if (session === undefined) return <main><p role="status">Cargando…</p></main>
  if (!session) return <AccountScreen />
  return <App key={session.user.id} />
}
