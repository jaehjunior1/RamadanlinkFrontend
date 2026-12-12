
import { useNavigate } from 'react-router-dom'
import { HeartHandshake, LogOut } from 'lucide-react'
import { getAuth, logout } from '../lib/auth'

function DashboardPage() {
  const navigate = useNavigate()
  const user = getAuth()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  if (!user) return null

  return (
    <main className="auth-page">
      <section className="auth-card dashboard-card">
        <div className="auth-brand">
          <HeartHandshake size={30} />
          <span>Ramadan<span>Link</span></span>
        </div>

        <span className="section-kicker">YOUR DASHBOARD</span>
        <h1>Welcome, {user.fullName}!</h1>
        <p>You are signed in to RamadanLink.</p>

        <div className="dashboard-info">
          <p><strong>Name:</strong> {user.fullName}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Account type:</strong> {user.role}</p>
        </div>

        <button className="auth-submit logout-button" onClick={handleLogout}>
          <LogOut size={17} /> Sign out
        </button>
      </section>
    </main>
  )
}

export default DashboardPage
