import { useMemo, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Stepper from './components/common/Stepper'
import Home from './pages/Home'
import AuthPage from './pages/AuthPage'
import CreateQuizPage from './pages/CreateQuizPage'
import QuestionsPage from './pages/QuestionsPage'
import AttemptPage from './pages/AttemptPage'
import Notice from './components/common/Notice'
import { decodeJwtPayload } from './utils/jwt'
import './App.css'

function App() {
  const [token, setToken] = useState(() => localStorage.getItem('quiz_token') || '')
  const [flash, setFlash] = useState({ message: '', tone: 'success' })

  const auth = useMemo(() => {
    if (!token) {
      return null
    }
    const payload = decodeJwtPayload(token)
    if (!payload) {
      return null
    }
    return {
      username: payload.sub || 'unknown',
      role: payload.role || 'ROLE_USER',
    }
  }, [token])

  const handleLogin = (jwt) => {
    localStorage.setItem('quiz_token', jwt)
    setToken(jwt)
    setFlash({ message: 'Signed in successfully.', tone: 'success' })
  }

  const handleLogout = () => {
    localStorage.removeItem('quiz_token')
    setToken('')
    setFlash({ message: 'Signed out.', tone: 'success' })
  }

  const showFlash = (message, tone = 'success') => {
    setFlash({ message, tone })
  }

  return (
    <BrowserRouter>
      <div className="app-shell">
        <header className="app-header">
        <div>
          <p className="eyebrow">Quiz Platform</p>
          <h1>JWT Authentication + Quiz Workflow</h1>
          <p className="subtitle">
            Register as USER or ADMIN, log in, create quizzes, attempt quizzes, and submit responses.
          </p>
        </div>
        {auth ? (
          <div className="auth-chip">
            <span>{auth.username}</span>
            <span>{auth.role}</span>
            <button type="button" onClick={handleLogout}>
              Logout
            </button>
          </div>
        ) : (
          <p className="ghost-chip">Not logged in</p>
        )}
      </header>

        <Stepper />
        {flash.message && (
          <Notice
            tone={flash.tone}
            message={flash.message}
            onClose={() => setFlash({ message: '', tone: 'success' })}
          />
        )}

        <main className="main-grid">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/auth" element={<AuthPage onLogin={handleLogin} onFlash={showFlash} />} />
            <Route path="/create" element={<CreateQuizPage token={token} onFlash={showFlash} />} />
            <Route path="/questions" element={<QuestionsPage />} />
            <Route path="/attempt" element={<AttemptPage token={token} onFlash={showFlash} />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
