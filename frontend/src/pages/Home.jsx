import { Link } from 'react-router-dom'

function Home() {
  return (
    <section className="panel">
      <h2>Welcome</h2>
      <p className="small">Follow the steps to register, create and attempt quizzes.</p>
      <div style={{ marginTop: 12 }}>
        <Link to="/auth" className="btn btn-primary">Get Started</Link>
      </div>
    </section>
  )
}

export default Home
