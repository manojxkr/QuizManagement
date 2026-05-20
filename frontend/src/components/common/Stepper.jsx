import { Link, useLocation } from 'react-router-dom'

const steps = [
  { path: '/', label: 'Home' },
  { path: '/auth', label: 'Auth' },
  { path: '/create', label: 'Create Quiz' },
  { path: '/questions', label: 'Questions' },
  { path: '/attempt', label: 'Attempt Quiz' },
]

function Stepper() {
  const loc = useLocation()

  return (
    <nav style={{ margin: '12px 0' }} aria-label="workflow-steps">
      <div style={{ display: 'flex', gap: 8 }}>
        {steps.map((s) => {
          const active = loc.pathname === s.path
          return (
            <Link key={s.path} to={s.path} className={`code-pill ${active ? 'active' : ''}`}>
              {s.label}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}

export default Stepper
