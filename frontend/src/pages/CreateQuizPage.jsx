import CreateQuizForm from '../components/quiz/CreateQuizForm'

function CreateQuizPage({ token, onFlash }) {
  return (
    <section>
      <CreateQuizForm token={token} onFlash={onFlash} />
    </section>
  )
}

export default CreateQuizPage
