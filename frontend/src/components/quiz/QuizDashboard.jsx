import CreateQuizForm from './CreateQuizForm'
import QuizAttempt from './QuizAttempt'

function QuizDashboard({ token, auth, onFlash }) {
  return (
    <section>
      <section className="panel" style={{ marginBottom: '12px' }}>
        <h2>Session</h2>
        <p className="small">
          Token status: {token ? 'Active' : 'Missing'} | Role: {auth?.role || 'N/A'}
        </p>
        {token ? <span className="code-pill">JWT ready for protected API calls</span> : null}
      </section>

      <CreateQuizForm token={token} onFlash={onFlash} />
      <QuizAttempt token={token} onFlash={onFlash} />
    </section>
  )
}

export default QuizDashboard
