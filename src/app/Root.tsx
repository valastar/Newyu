import AccountScreen from '../features/account/AccountScreen'
import { useSession } from '../features/account/useSession'
import Gate from '../features/onboarding/Gate'

export default function Root() {
  const session = useSession()
  if (session === undefined) return <main><p role="status">Cargando…</p></main>
  if (!session) return <AccountScreen />
  return <Gate key={session.user.id} userId={session.user.id} />
}
