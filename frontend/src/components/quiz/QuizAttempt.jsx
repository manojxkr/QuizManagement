import { useMemo, useState } from 'react'
import { getQuizQuestions, submitQuiz } from '../../api/quizApi'

function QuizAttempt({ token, onFlash }) {
  const [quizId, setQuizId] = useState('')
  const [questions, setQuestions] = useState([])
  const [answers, setAnswers] = useState({})
  const [loading, setLoading] = useState(false)
  const [score, setScore] = useState(null)

  const canSubmit = useMemo(
    () => questions.length > 0 && Object.keys(answers).length === questions.length,
    [questions, answers],
  )

  const loadQuestions = async () => {
    if (!token) {
      onFlash('Login first to load quiz questions.', 'error')
      return
    }
    if (!quizId) {
      onFlash('Enter a quiz ID.', 'error')
      return
    }

    setLoading(true)
    setScore(null)
    try {
      const payload = await getQuizQuestions(quizId, token)
      setQuestions(payload)
      setAnswers({})
      onFlash(`Loaded ${payload.length} questions.`)
    } catch (error) {
      onFlash(error.message || 'Unable to load quiz questions', 'error')
      setQuestions([])
    } finally {
      setLoading(false)
    }
  }

  const chooseAnswer = (questionId, value) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }))
  }

  const onSubmit = async () => {
    if (!token) {
      onFlash('Login first to submit quiz.', 'error')
      return
    }

    const responses = questions.map((q) => ({
      id: q.id,
      response: answers[q.id] || '',
    }))

    setLoading(true)
    try {
      const result = await submitQuiz(quizId, responses, token)
      setScore(result)
      onFlash('Quiz submitted.')
    } catch (error) {
      onFlash(error.message || 'Unable to submit quiz', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="panel">
      <h2>Take Quiz</h2>
      <p className="small">Enter quiz ID, choose answers, and submit for score.</p>

      <div className="row">
        <div className="field">
          <label htmlFor="quiz-id">Quiz ID</label>
          <input
            id="quiz-id"
            type="number"
            min="1"
            value={quizId}
            onChange={(event) => setQuizId(event.target.value)}
            placeholder="e.g. 1"
          />
        </div>

        <div className="field" style={{ justifyContent: 'end', display: 'flex' }}>
          <button className="btn btn-muted" type="button" onClick={loadQuestions} disabled={loading}>
            {loading ? 'Loading...' : 'Load Questions'}
          </button>
        </div>
      </div>

      {questions.map((q, index) => (
        <article key={q.id} className="quiz-card">
          <h3>
            Q{index + 1}. {q.questionTitle}
          </h3>
          <div className="options">
            {[q.option1, q.option2, q.option3, q.option4].map((option) => (
              <label key={`${q.id}-${option}`} className="option">
                <input
                  type="radio"
                  name={`q-${q.id}`}
                  checked={answers[q.id] === option}
                  onChange={() => chooseAnswer(q.id, option)}
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </article>
      ))}

      {questions.length > 0 && (
        <button className="btn btn-primary" type="button" onClick={onSubmit} disabled={!canSubmit || loading}>
          Submit Quiz
        </button>
      )}

      {score !== null && <p className="small">Score: {score}</p>}
    </section>
  )
}

export default QuizAttempt
