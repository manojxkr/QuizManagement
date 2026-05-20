import { useState } from 'react'
import { registerUser } from '../../api/quizApi'

function RegisterForm({ onFlash }) {
  const [form, setForm] = useState({ username: '', password: '', role: 'USER' })
  const [loading, setLoading] = useState(false)

  const onChange = (event) => {
    setForm((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }))
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    setLoading(true)
    try {
      await registerUser(form)
      onFlash('Registered. You can log in now.')
      setForm({ username: '', password: '', role: 'USER' })
    } catch (error) {
      onFlash(error.message || 'Registration failed', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="register-username">Username</label>
        <input
          id="register-username"
          name="username"
          value={form.username}
          onChange={onChange}
          minLength={3}
          required
        />
      </div>

      <div className="field">
        <label htmlFor="register-password">Password</label>
        <input
          id="register-password"
          type="password"
          name="password"
          value={form.password}
          onChange={onChange}
          minLength={4}
          required
        />
      </div>

      <div className="field">
        <label htmlFor="register-role">Role</label>
        <select id="register-role" name="role" value={form.role} onChange={onChange}>
          <option value="USER">USER</option>
          <option value="ADMIN">ADMIN</option>
        </select>
      </div>

      <button className="btn btn-primary" type="submit" disabled={loading}>
        {loading ? 'Registering...' : 'Register'}
      </button>
    </form>
  )
}

export default RegisterForm
