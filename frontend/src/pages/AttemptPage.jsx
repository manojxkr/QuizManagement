import QuizAttempt from '../components/quiz/QuizAttempt'

function AttemptPage({ token, onFlash }) {
  return (
    <section>
      <QuizAttempt token={token} onFlash={onFlash} />
    </section>
  )
}

export default AttemptPage
