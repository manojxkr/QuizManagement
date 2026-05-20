import { useState } from 'react'
import RegisterForm from './RegisterForm'
import LoginForm from './LoginForm'

function AuthPanel({ onLogin, onFlash }) {
  const [tab, setTab] = useState('login')

  const announce = (message, tone = 'success') => {
    onFlash(message, tone)
  }

  return (
    <section className="panel">
      <h2>Authentication</h2>
      <p className="small">Create an account with role USER/ADMIN, then log in for JWT.</p>

      <div className="tabs" role="tablist" aria-label="auth tabs">
        <button
          type="button"
          className={tab === 'login' ? 'active' : ''}
          onClick={() => setTab('login')}
        >
          Login
        </button>
        <button
          type="button"
          className={tab === 'register' ? 'active' : ''}
          onClick={() => setTab('register')}
        >
          Register
        </button>
      </div>

      <div style={{ marginTop: '12px' }}>
        {tab === 'login' ? (
          <LoginForm onLogin={onLogin} onFlash={announce} />
        ) : (
          <RegisterForm onFlash={announce} />
        )}
      </div>
    </section>
  )
}

export default AuthPanel
