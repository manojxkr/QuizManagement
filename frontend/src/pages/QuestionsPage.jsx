import { useEffect, useState } from 'react'
import { http } from '../api/quizApi'

function QuestionsPage() {
  const [questions, setQuestions] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    http('/questions/questions')
      .then((res) => mounted && setQuestions(res))
      .catch(() => {})
      .finally(() => mounted && setLoading(false))
    return () => (mounted = false)
  }, [])

  return (
    <section className="panel">
      <h2>All Questions</h2>
      {loading && <p className="small">Loading...</p>}
      {questions.map((q) => (
        <article key={q.id} className="quiz-card">
          <h3>{q.questionTitle}</h3>
          <p className="small">Category: {q.category} | Difficulty: {q.difficultylevel}</p>
        </article>
      ))}
    </section>
  )
}

export default QuestionsPage
