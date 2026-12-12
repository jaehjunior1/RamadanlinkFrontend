
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { HeartHandshake } from 'lucide-react'
import { registerUser, saveAuth } from '../lib/auth'

function RegisterPage() {
  const navigate = useNavigate()

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState<'VOLUNTEER' | 'ORGANISATION'>('VOLUNTEER')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const auth = await registerUser({ fullName, email, password, role })
      saveAuth(auth)
      navigate('/dashboard')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to register.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <Link to="/" className="auth-brand">
          <HeartHandshake size={30} />
          <span>Ramadan<span>Link</span></span>
        </Link>

        <div className="auth-heading">
          <span className="section-kicker">JOIN OUR COMMUNITY</span>
          <h1>Create your account</h1>
          <p>Choose how you want to contribute to your community.</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <label htmlFor="fullName">Full name</label>
          <input
            id="fullName"
            type="text"
            placeholder="Enter your full name"
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            maxLength={100}
            required
          />

          <label htmlFor="registerEmail">Email address</label>
          <input
            id="registerEmail"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            maxLength={150}
            required
          />

          <label htmlFor="registerPassword">Password</label>
          <input
            id="registerPassword"
            type="password"
            placeholder="At least 8 characters"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            minLength={8}
            maxLength={72}
            required
          />

          <label htmlFor="role">I want to join as</label>
          <select
            id="role"
            value={role}
            onChange={(event) =>
              setRole(event.target.value as 'VOLUNTEER' | 'ORGANISATION')
            }
          >
            <option value="VOLUNTEER">Volunteer</option>
            <option value="ORGANISATION">Organisation</option>
          </select>

          {error && <p className="auth-error">{error}</p>}

          <button className="auth-submit" type="submit" disabled={loading}>
            {loading ? 'Creating account...' : 'Create account'}
          </button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>

        <Link to="/" className="auth-back">← Back to homepage</Link>
      </section>
    </main>
  )
}

export default RegisterPage
