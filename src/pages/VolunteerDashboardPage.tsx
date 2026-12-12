
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  HeartHandshake,
  LogOut,
  MapPin,
  CalendarDays,
  Users,
  Search,
  RefreshCw,
  ClipboardList,
  CheckCircle2,
  Clock,
  XCircle,
} from 'lucide-react'
import { getAuth, logout } from '../lib/auth'
import {
  getOpportunities,
  getMyApplications,
  applyToOpportunity,
  type Opportunity,
  type VolunteerApplication,
} from '../lib/opportunities'

function DashboardPage() {
  const navigate = useNavigate()
  const user = getAuth()

  const [opportunities, setOpportunities] = useState<Opportunity[]>([])
  const [applications, setApplications] = useState<VolunteerApplication[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [activeTab, setActiveTab] = useState<'opportunities' | 'applications'>(
    'opportunities',
  )
  const [selectedOpportunity, setSelectedOpportunity] =
    useState<Opportunity | null>(null)
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState('')

  async function loadDashboard() {
    setLoading(true)
    setError('')

    try {
      const [opportunityData, applicationData] = await Promise.all([
        getOpportunities(),
        getMyApplications(),
      ])

      setOpportunities(opportunityData)
      setApplications(applicationData)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to load your dashboard.',
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (user?.role === 'VOLUNTEER') {
      void loadDashboard()
    } else {
      setLoading(false)
    }
  }, [])

  function handleLogout() {
    logout()
    navigate('/login')
  }

  async function handleApply(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!selectedOpportunity) return

    setSubmitting(true)
    setError('')
    setSuccess('')

    try {
      await applyToOpportunity(selectedOpportunity.id, message)

      setSuccess('Your application was submitted successfully!')
      setSelectedOpportunity(null)
      setMessage('')

      await loadDashboard()
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to submit application.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  const filteredOpportunities = useMemo(() => {
    const term = search.toLowerCase()

    return opportunities.filter((opportunity) =>
      [
        opportunity.title,
        opportunity.description,
        opportunity.location,
        opportunity.organisationName,
        opportunity.type,
      ]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(term)),
    )
  }, [opportunities, search])

  const pendingCount = applications.filter(
    (application) => application.status === 'PENDING',
  ).length

  const acceptedCount = applications.filter(
    (application) => application.status === 'ACCEPTED',
  ).length

  if (!user) return null

  if (user.role !== 'VOLUNTEER') {
    return (
      <main className="volunteer-dashboard">
        <header className="volunteer-header">
          <div className="volunteer-brand">
            <HeartHandshake size={30} />
            <span>Ramadan<span>Link</span></span>
          </div>
          <button onClick={handleLogout} className="dashboard-logout">
            <LogOut size={17} /> Sign out
          </button>
        </header>
        <section className="dashboard-content">
          <h1>Welcome, {user.fullName}!</h1>
          <p>Your {user.role.toLowerCase()} dashboard is coming next.</p>
        </section>
      </main>
    )
  }

  return (
    <main className="volunteer-dashboard">
      <header className="volunteer-header">
        <div className="volunteer-brand">
          <HeartHandshake size={30} />
          <span>Ramadan<span>Link</span></span>
        </div>

        <div className="volunteer-user">
          <span>{user.fullName}</span>
          <button onClick={handleLogout} className="dashboard-logout">
            <LogOut size={17} /> Sign out
          </button>
        </div>
      </header>

      <section className="dashboard-content">
        <div className="volunteer-welcome">
          <div>
            <span className="section-kicker">VOLUNTEER DASHBOARD</span>
            <h1>Assalamu Alaikum, {user.fullName}!</h1>
            <p>Find opportunities to serve your community this Ramadan.</p>
          </div>
          <HeartHandshake size={65} />
        </div>

        <div className="volunteer-stats">
          <article className="volunteer-stat">
            <Search size={24} />
            <div>
              <strong>{opportunities.length}</strong>
              <span>Opportunities</span>
            </div>
          </article>

          <article className="volunteer-stat">
            <ClipboardList size={24} />
            <div>
              <strong>{applications.length}</strong>
              <span>My applications</span>
            </div>
          </article>

          <article className="volunteer-stat">
            <Clock size={24} />
            <div>
              <strong>{pendingCount}</strong>
              <span>Pending</span>
            </div>
          </article>

          <article className="volunteer-stat">
            <CheckCircle2 size={24} />
            <div>
              <strong>{acceptedCount}</strong>
              <span>Accepted</span>
            </div>
          </article>
        </div>

        {error && <div className="dashboard-alert error-alert">{error}</div>}
        {success && (
          <div className="dashboard-alert success-alert">{success}</div>
        )}

        <div className="dashboard-tabs">
          <button
            className={activeTab === 'opportunities' ? 'active' : ''}
            onClick={() => setActiveTab('opportunities')}
          >
            Browse opportunities
          </button>

          <button
            className={activeTab === 'applications' ? 'active' : ''}
            onClick={() => setActiveTab('applications')}
          >
            My applications ({applications.length})
          </button>
        </div>

        {activeTab === 'opportunities' && (
          <section>
            <div className="dashboard-section-heading">
              <div>
                <h2>Find an opportunity</h2>
                <p>Discover ways to make a difference.</p>
              </div>

              <button
                className="refresh-button"
                onClick={() => void loadDashboard()}
                disabled={loading}
              >
                <RefreshCw size={17} /> Refresh
              </button>
            </div>

            <div className="opportunity-search">
              <Search size={19} />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by title, organisation or location..."
              />
            </div>

            {loading ? (
              <p className="dashboard-message">Loading opportunities...</p>
            ) : filteredOpportunities.length === 0 ? (
              <p className="dashboard-message">
                No opportunities found. Try another search or refresh later.
              </p>
            ) : (
              <div className="opportunity-grid">
                {filteredOpportunities.map((opportunity) => {
                  const alreadyApplied = applications.some(
                    (application) =>
                      application.opportunityId === opportunity.id,
                  )

                  return (
                    <article
                      className="opportunity-card"
                      key={opportunity.id}
                    >
                      <span className="opportunity-type">
                        {opportunity.type || 'VOLUNTEERING'}
                      </span>

                      <h3>{opportunity.title}</h3>

                      <p className="opportunity-description">
                        {opportunity.description}
                      </p>

                      <div className="opportunity-meta">
                        <span>
                          <HeartHandshake size={16} />
                          {opportunity.organisationName}
                        </span>

                        <span>
                          <MapPin size={16} />
                          {opportunity.location}
                        </span>

                        <span>
                          <CalendarDays size={16} />
                          {opportunity.startDateTime
                            ? new Date(
                                opportunity.startDateTime,
                              ).toLocaleDateString()
                            : 'Date to be announced'}
                        </span>

                        <span>
                          <Users size={16} />
                          {opportunity.volunteersNeeded} volunteers needed
                        </span>
                      </div>

                      <button
                        className="opportunity-apply"
                        disabled={alreadyApplied}
                        onClick={() => {
                          setError('')
                          setSuccess('')
                          setSelectedOpportunity(opportunity)
                        }}
                      >
                        {alreadyApplied ? 'Already applied' : 'Apply now'}
                      </button>
                    </article>
                  )
                })}
              </div>
            )}
          </section>
        )}

        {activeTab === 'applications' && (
          <section>
            <div className="dashboard-section-heading">
              <div>
                <h2>My applications</h2>
                <p>Keep track of your volunteering applications.</p>
              </div>
            </div>

            {loading ? (
              <p className="dashboard-message">Loading applications...</p>
            ) : applications.length === 0 ? (
              <p className="dashboard-message">
                You haven't applied for any opportunities yet.
              </p>
            ) : (
              <div className="application-list">
                {applications.map((application) => (
                  <article
                    className="application-card"
                    key={application.id}
                  >
                    <div>
                      <h3>{application.opportunityTitle}</h3>
                      <p>
                        Submitted{' '}
                        {application.createdAt
                          ? new Date(
                              application.createdAt,
                            ).toLocaleDateString()
                          : ''}
                      </p>
                    </div>

                    <span
                      className={`application-status ${application.status.toLowerCase()}`}
                    >
                      {application.status === 'ACCEPTED' && (
                        <CheckCircle2 size={15} />
                      )}
                      {application.status === 'PENDING' && (
                        <Clock size={15} />
                      )}
                      {application.status === 'REJECTED' && (
                        <XCircle size={15} />
                      )}
                      {application.status}
                    </span>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}
      </section>

      {selectedOpportunity && (
        <div className="application-modal">
          <form onSubmit={handleApply} className="application-modal-card">
            <h2>Apply for opportunity</h2>
            <h3>{selectedOpportunity.title}</h3>
            <p>{selectedOpportunity.organisationName}</p>

            <label htmlFor="applicationMessage">
              Why would you like to volunteer?
            </label>

            <textarea
              id="applicationMessage"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Introduce yourself and tell the organisation why you are interested..."
              rows={5}
              required
            />

            <div className="application-modal-actions">
              <button
                type="button"
                className="cancel-application"
                onClick={() => setSelectedOpportunity(null)}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="opportunity-apply"
                disabled={submitting}
              >
                {submitting ? 'Submitting...' : 'Submit application'}
              </button>
            </div>
          </form>
        </div>
      )}
    </main>
  )
}

export default DashboardPage
