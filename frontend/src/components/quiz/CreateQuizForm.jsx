import { useState } from 'react'
import { createQuiz } from '../../api/quizApi'

function CreateQuizForm({ token, onFlash }) {
  const [form, setForm] = useState({ category: 'java', numQ: 5, title: 'Daily Quiz' })
  const [loading, setLoading] = useState(false)

  const onChange = (event) => {
    setForm((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }))
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    if (!token) {
      onFlash('Login first to create a quiz.', 'error')
      return
    }

    setLoading(true)
    try {
      const result = await createQuiz({ ...form, token })
      onFlash(typeof result === 'string' ? result : 'Quiz created')
    } catch (error) {
      onFlash(error.message || 'Unable to create quiz', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="panel">
      <h2>Create Quiz</h2>
      <p className="small">Uses POST /quiz/create with query parameters.</p>
      <form onSubmit={onSubmit}>
        <div className="field">
          <label htmlFor="category">Category</label>
          <input id="category" name="category" value={form.category} onChange={onChange} required />
        </div>

        <div className="row">
          <div className="field">
            <label htmlFor="numQ">Questions</label>
            <input
              id="numQ"
              type="number"
              min="1"
              name="numQ"
              value={form.numQ}
              onChange={onChange}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="title">Title</label>
            <input id="title" name="title" value={form.title} onChange={onChange} required />
          </div>
        </div>

        <button className="btn btn-primary" type="submit" disabled={loading}>
          {loading ? 'Creating...' : 'Create Quiz'}
        </button>
      </form>
    </section>
  )
}

export default CreateQuizForm
