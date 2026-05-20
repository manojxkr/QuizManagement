import AuthPanel from '../components/auth/AuthPanel'

function AuthPage({ onLogin, onFlash }) {
  return (
    <section>
      <AuthPanel onLogin={onLogin} onFlash={onFlash} />
    </section>
  )
}

export default AuthPage
