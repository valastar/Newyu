export default function AccountScreen() {
  return <>
    <h1>Cuenta</h1>
    <label>Correo<input type="email" autoComplete="email" /></label>
    <label>Contraseña<input type="password" autoComplete="current-password" /></label>
    <button className="primario" disabled>Iniciar sesión</button>
    <p>El inicio de sesión funcionará cuando conectemos Supabase.</p>
  </>
}