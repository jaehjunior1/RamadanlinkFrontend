import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Building2,
  CheckCircle2,
  Clock,
  LogOut,
  MapPin,
  RefreshCw,
  ShieldCheck,
  XCircle,
} from 'lucide-react'

import { getAuth, logout } from '../lib/auth'
import {
  approveOrganisation,
  getAllOrganisations,
  getPendingOrganisations,
  rejectOrganisation,
  type AdminOrganisation,
} from '../lib/admin'

type Tab = 'pending' | 'all'

function AdminDashboardPage() {
  const navigate = useNavigate()
  const user = getAuth()

  const [organisations, setOrganisations] = useState<AdminOrganisation[]>([])
  const [pendingOrganisations, setPendingOrganisations] = useState<
    AdminOrganisation[]
  >([])
  const [activeTab, setActiveTab] = useState<Tab>('pending')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [actionLoading, setActionLoading] = useState<number | null>(null)

  const loadOrganisations = useCallback(async () => {
    setLoading(true)
    setError('')

    try {
      const [all, pending] = await Promise.all([
        getAllOrganisations(),
        getPendingOrganisations(),
      ])

      setOrganisations(all)
      setPendingOrganisations(pending)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to load organisations.',
      )
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadOrganisations()
  }, [loadOrganisations])

  async function handleApproval(id: number) {
    setActionLoading(id)
    setError('')

    try {
      await approveOrganisation(id)
      await loadOrganisations()
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to approve organisation.',
      )
    } finally {
      setActionLoading(null)
    }
  }

  async function handleRejection(id: number) {
    const confirmed = window.confirm(
      'Are you sure you want to reject this organisation?',
    )

    if (!confirmed) return

    setActionLoading(id)
    setError('')

    try {
      await rejectOrganisation(id)
      await loadOrganisations()
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to reject organisation.',
      )
    } finally {
      setActionLoading(null)
    }
  }

  function handleLogout() {
    logout()
    navigate('/login')
  }

  const displayedOrganisations =
    activeTab === 'pending' ? pendingOrganisations : organisations

  if (!user || user.role !== 'ADMIN') {
    return null
  }

  return (
    <main className="admin-dashboard">
      <header className="admin-header">
        <div className="admin-brand">
          <div className="admin-brand-icon">
            <ShieldCheck size={24} />
          </div>
          <div>
            <h2>RamadanLink</h2>
            <span>Administration</span>
          </div>
        </div>

        <button className="admin-logout" onClick={handleLogout}>
          <LogOut size={17} />
          Sign out
        </button>
      </header>

      <section className="admin-content">
        <div className="admin-welcome">
          <div>
            <span className="admin-eyebrow">ADMINISTRATOR WORKSPACE</span>
            <h1>Organisation management</h1>
            <p>
              Review organisation registrations and manage platform approval.
            </p>
          </div>

          <button
            className="admin-refresh"
            onClick={() => void loadOrganisations()}
            disabled={loading}
          >
            <RefreshCw size={17} />
            Refresh
          </button>
        </div>

        <div className="admin-stats">
          <article className="admin-stat-card">
            <div className="admin-stat-icon">
              <Building2 size={21} />
            </div>
            <span>Total organisations</span>
            <strong>{organisations.length}</strong>
          </article>

          <article className="admin-stat-card">
            <div className="admin-stat-icon pending">
              <Clock size={21} />
            </div>
            <span>Awaiting approval</span>
            <strong>{pendingOrganisations.length}</strong>
          </article>

          <article className="admin-stat-card">
            <div className="admin-stat-icon approved">
              <CheckCircle2 size={21} />
            </div>
            <span>Approved</span>
            <strong>
              {organisations.filter((item) => item.status === 'APPROVED').length}
            </strong>
          </article>
        </div>

        <section className="admin-organisations">
          <div className="admin-section-heading">
            <div>
              <h2>Registered organisations</h2>
              <p>Review and manage organisation applications.</p>
            </div>
          </div>

          <div className="admin-tabs">
            <button
              className={activeTab === 'pending' ? 'active' : ''}
              onClick={() => setActiveTab('pending')}
            >
              Pending ({pendingOrganisations.length})
            </button>

            <button
              className={activeTab === 'all' ? 'active' : ''}
              onClick={() => setActiveTab('all')}
            >
              All organisations ({organisations.length})
            </button>
          </div>

          {error && (
            <div className="admin-error">
              <XCircle size={18} />
              {error}
            </div>
          )}

          {loading ? (
            <div className="admin-empty">Loading organisations...</div>
          ) : displayedOrganisations.length === 0 ? (
            <div className="admin-empty">
              <Building2 size={35} />
              <h3>No organisations found</h3>
              <p>
                {activeTab === 'pending'
                  ? 'There are no organisations waiting for approval.'
                  : 'No organisations have registered yet.'}
              </p>
            </div>
          ) : (
            <div className="admin-organisation-list">
              {displayedOrganisations.map((organisation) => (
                <article
                  className="admin-organisation-card"
                  key={organisation.id}
                >
                  <div className="admin-organisation-top">
                    <div className="admin-organisation-icon">
                      <Building2 size={22} />
                    </div>

                    <span
                      className={`admin-status ${organisation.status.toLowerCase()}`}
                    >
                      {organisation.status}
                    </span>
                  </div>

                  <h3>{organisation.name}</h3>
                  <p className="admin-owner">
                    Registered by {organisation.ownerName}
                  </p>

                  <p className="admin-description">
                    {organisation.description}
                  </p>

                  <div className="admin-details">
                    <span>
                      <MapPin size={15} />
                      {organisation.location}
                    </span>
                    <span>{organisation.contactEmail}</span>
                    {organisation.phone && (
                      <span>{organisation.phone}</span>
                    )}
                  </div>

                  {organisation.status === 'PENDING' && (
                    <div className="admin-actions">
                      <button
                        className="admin-approve"
                        onClick={() => void handleApproval(organisation.id)}
                        disabled={actionLoading !== null}
                      >
                        <CheckCircle2 size={17} />
                        {actionLoading === organisation.id
                          ? 'Processing...'
                          : 'Approve'}
                      </button>

                      <button
                        className="admin-reject"
                        onClick={() => void handleRejection(organisation.id)}
                        disabled={actionLoading !== null}
                      >
                        <XCircle size={17} />
                        Reject
                      </button>
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>
      </section>
    </main>
  )
}

export default AdminDashboardPage