
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  HeartHandshake,
  LogOut,
  Building2,
  Plus,
  ClipboardList,
  Users,
  CheckCircle2,
  Clock,
  XCircle,

  MapPin,
  CalendarDays,
} from 'lucide-react'
import { getAuth, logout } from '../lib/auth'
import {
  getOrganisationProfile,
  createOrganisationProfile,
  getOrganisationOpportunities,
  createOrganisationOpportunity,
  closeOrganisationOpportunity,
  getOpportunityApplications,
  updateApplicationStatus,
  type OrganisationProfile,
  type OrganisationOpportunity,
  type OrganisationApplication,
} from '../lib/organisation'

const opportunityTypes = [
  { value: 'IFTAR_DISTRIBUTION', label: 'Iftar Distribution' },
  { value: 'FOOD_PACKAGES', label: 'Food Packages' },
  { value: 'COMMUNITY_SUPPORT', label: 'Community Support' },
]

function OrganisationDashboardPage() {
  const navigate = useNavigate()
  const user = getAuth()

  const [profile, setProfile] = useState<OrganisationProfile | null>(null)
  const [opportunities, setOpportunities] = useState<OrganisationOpportunity[]>([])
  const [applications, setApplications] = useState<OrganisationApplication[]>([])
  const [selectedOpportunity, setSelectedOpportunity] =
    useState<OrganisationOpportunity | null>(null)

  const [tab, setTab] = useState<'overview' | 'opportunities' | 'applications'>('overview')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [showOpportunityForm, setShowOpportunityForm] = useState(false)

  const [profileForm, setProfileForm] = useState({
    name: '',
    description: '',
    contactEmail: user?.email || '',
    phone: '',
    location: '',
  })

  const [opportunityForm, setOpportunityForm] = useState({
    title: '',
    description: '',
    type: 'IFTAR_DISTRIBUTION',
    location: '',
    startDateTime: '',
    endDateTime: '',
    volunteersNeeded: 1,
  })

  function handleLogout() {
    logout()
    navigate('/login')
  }

  async function loadDashboard() {
    setLoading(true)
    setError('')

    try {
      const organisation = await getOrganisationProfile()
      setProfile(organisation)

      const ownOpportunities = await getOrganisationOpportunities()
      setOpportunities(ownOpportunities)
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to load organisation data.',
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadDashboard()
  }, [])

  async function handleCreateProfile(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSaving(true)
    setError('')
    setSuccess('')

    try {
      const result = await createOrganisationProfile(profileForm)
      setProfile(result)
      setSuccess('Organisation profile created successfully.')

      const ownOpportunities = await getOrganisationOpportunities()
      setOpportunities(ownOpportunities)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to create profile.')
    } finally {
      setSaving(false)
    }
  }

  async function handleCreateOpportunity(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSaving(true)
    setError('')
    setSuccess('')

    try {
      await createOrganisationOpportunity(opportunityForm)
      setSuccess('Opportunity published successfully.')
      setShowOpportunityForm(false)

      setOpportunityForm({
        title: '',
        description: '',
        type: 'IFTAR_DISTRIBUTION',
        location: '',
        startDateTime: '',
        endDateTime: '',
        volunteersNeeded: 1,
      })

      await loadDashboard()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to publish opportunity.')
    } finally {
      setSaving(false)
    }
  }

  async function handleCloseOpportunity(id: number) {
    if (!window.confirm('Are you sure you want to close this opportunity?')) return

    setError('')
    setSuccess('')

    try {
      await closeOrganisationOpportunity(id)
      setSuccess('Opportunity closed successfully.')
      await loadDashboard()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to close opportunity.')
    }
  }

  async function openApplications(opportunity: OrganisationOpportunity) {
    setSelectedOpportunity(opportunity)
    setTab('applications')
    setError('')

    try {
      const result = await getOpportunityApplications(opportunity.id)
      setApplications(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load applications.')
    }
  }

  async function handleApplicationAction(
    applicationId: number,
    action: 'accept' | 'reject',
  ) {
    setError('')
    setSuccess('')

    try {
      await updateApplicationStatus(applicationId, action)

      if (selectedOpportunity) {
        const result = await getOpportunityApplications(selectedOpportunity.id)
        setApplications(result)
      }

      setSuccess(`Application ${action}ed successfully.`)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to update application.')
    }
  }

  const pendingCount = applications.filter(a => a.status === 'PENDING').length
  const acceptedCount = applications.filter(a => a.status === 'ACCEPTED').length

  if (!user) return null

  return (
    <main className="organisation-dashboard">
      <header className="organisation-header">
        <div className="organisation-brand">
          <HeartHandshake size={29} />
          <span>Ramadan<span>Link</span></span>
        </div>

        <div className="organisation-header-right">
          <span>{profile?.name || user.fullName}</span>
          <button onClick={handleLogout}>
            <LogOut size={17} /> Sign out
          </button>
        </div>
      </header>

      <section className="organisation-content">
        <div className="organisation-welcome">
          <div>
            <span className="section-kicker">ORGANISATION DASHBOARD</span>
            <h1>Welcome, {profile?.name || user.fullName}!</h1>
            <p>Manage your Ramadan initiatives and connect with volunteers.</p>
          </div>
          <Building2 size={58} />
        </div>

        {error && <div className="org-alert org-error">{error}</div>}
        {success && <div className="org-alert org-success">{success}</div>}

        {loading ? (
          <p className="org-empty">Loading organisation dashboard...</p>
        ) : !profile ? (
          <section className="org-panel">
            <h2>Complete your organisation profile</h2>
            <p>Provide your organisation details before publishing opportunities.</p>

            <form className="org-form" onSubmit={handleCreateProfile}>
              <label>Organisation name</label>
              <input required maxLength={150} value={profileForm.name}
                onChange={e => setProfileForm({ ...profileForm, name: e.target.value })} />

              <label>Description</label>
              <textarea required maxLength={1000} rows={4}
                value={profileForm.description}
                onChange={e => setProfileForm({ ...profileForm, description: e.target.value })} />

              <label>Contact email</label>
              <input type="email" required value={profileForm.contactEmail}
                onChange={e => setProfileForm({ ...profileForm, contactEmail: e.target.value })} />

              <label>Phone number</label>
              <input maxLength={30} value={profileForm.phone}
                onChange={e => setProfileForm({ ...profileForm, phone: e.target.value })} />

              <label>Location</label>
              <input required maxLength={200} value={profileForm.location}
                onChange={e => setProfileForm({ ...profileForm, location: e.target.value })} />

              <button className="org-primary" disabled={saving}>
                {saving ? 'Creating profile...' : 'Create organisation profile'}
              </button>
            </form>
          </section>
        ) : (
          <>
            <div className="org-profile-summary">
              <div>
                <strong>{profile.name}</strong>
                <p>{profile.description}</p>
                <span><MapPin size={15} /> {profile.location}</span>
              </div>
              <span className={`org-status ${profile.status.toLowerCase()}`}>
                {profile.status}
              </span>
            </div>

            {profile.status !== 'APPROVED' && (
              <div className="org-alert org-pending">
                Your organisation profile is awaiting administrator approval.
                You may not be able to publish opportunities until it is approved.
              </div>
            )}

            <div className="org-stats">
              <article>
                <ClipboardList size={23} />
                <strong>{opportunities.length}</strong>
                <span>Opportunities</span>
              </article>
              <article>
                <Users size={23} />
                <strong>{applications.length}</strong>
                <span>Loaded applications</span>
              </article>
              <article>
                <Clock size={23} />
                <strong>{pendingCount}</strong>
                <span>Pending applications</span>
              </article>
              <article>
                <CheckCircle2 size={23} />
                <strong>{acceptedCount}</strong>
                <span>Accepted applications</span>
              </article>
            </div>

            <nav className="org-tabs">
              <button className={tab === 'overview' ? 'active' : ''}
                onClick={() => setTab('overview')}>Overview</button>
              <button className={tab === 'opportunities' ? 'active' : ''}
                onClick={() => setTab('opportunities')}>My opportunities</button>
              <button className={tab === 'applications' ? 'active' : ''}
                onClick={() => setTab('applications')}>Applications</button>
            </nav>

            {tab === 'overview' && (
              <section className="org-panel">
                <h2>Organisation overview</h2>
                <p><strong>Contact:</strong> {profile.contactEmail}</p>
                <p><strong>Phone:</strong> {profile.phone || 'Not provided'}</p>
                <p><strong>Location:</strong> {profile.location}</p>
                <p><strong>Approval status:</strong> {profile.status}</p>

                <button className="org-primary"
                  onClick={() => {
                    setTab('opportunities')
                    setShowOpportunityForm(true)
                  }}>
                  <Plus size={18} /> Create an opportunity
                </button>
              </section>
            )}

            {tab === 'opportunities' && (
              <section>
                <div className="org-section-heading">
                  <div>
                    <h2>My opportunities</h2>
                    <p>Publish and manage your volunteering opportunities.</p>
                  </div>
                  <button className="org-primary"
                    onClick={() => setShowOpportunityForm(!showOpportunityForm)}>
                    <Plus size={18} /> Create opportunity
                  </button>
                </div>

                {showOpportunityForm && (
                  <form className="org-form org-panel" onSubmit={handleCreateOpportunity}>
                    <h2>Publish a new opportunity</h2>

                    <label>Opportunity title</label>
                    <input required maxLength={150} value={opportunityForm.title}
                      onChange={e => setOpportunityForm({ ...opportunityForm, title: e.target.value })} />

                    <label>Description</label>
                    <textarea required maxLength={2000} rows={4}
                      value={opportunityForm.description}
                      onChange={e => setOpportunityForm({ ...opportunityForm, description: e.target.value })} />

                    <label>Opportunity type</label>
                    <select value={opportunityForm.type}
                      onChange={e => setOpportunityForm({ ...opportunityForm, type: e.target.value })}>
                      {opportunityTypes.map(type => (
                        <option key={type.value} value={type.value}>{type.label}</option>
                      ))}
                    </select>

                    <label>Location</label>
                    <input required maxLength={200} value={opportunityForm.location}
                      onChange={e => setOpportunityForm({ ...opportunityForm, location: e.target.value })} />

                    <label>Start date and time</label>
                    <input type="datetime-local" required value={opportunityForm.startDateTime}
                      onChange={e => setOpportunityForm({ ...opportunityForm, startDateTime: e.target.value })} />

                    <label>End date and time</label>
                    <input type="datetime-local" required value={opportunityForm.endDateTime}
                      onChange={e => setOpportunityForm({ ...opportunityForm, endDateTime: e.target.value })} />

                    <label>Number of volunteers needed</label>
                    <input type="number" min={1} max={10000} required
                      value={opportunityForm.volunteersNeeded}
                      onChange={e => setOpportunityForm({ ...opportunityForm, volunteersNeeded: Number(e.target.value) })} />

                    <div className="org-form-actions">
                      <button type="button" className="org-secondary"
                        onClick={() => setShowOpportunityForm(false)}>Cancel</button>
                      <button className="org-primary" disabled={saving}>
                        {saving ? 'Publishing...' : 'Publish opportunity'}
                      </button>
                    </div>
                  </form>
                )}

                <div className="org-opportunity-list">
                  {opportunities.length === 0 ? (
                    <p className="org-empty">You haven't published any opportunities yet.</p>
                  ) : opportunities.map(opportunity => (
                    <article className="org-opportunity-card" key={opportunity.id}>
                      <div>
                        <span className="org-status">{opportunity.status}</span>
                        <h3>{opportunity.title}</h3>
                        <p>{opportunity.description}</p>
                        <span><MapPin size={15} /> {opportunity.location}</span>
                        <span><CalendarDays size={15} />
                          {new Date(opportunity.startDateTime).toLocaleString()}
                        </span>
                      </div>
                      <div className="org-card-actions">
                        <button className="org-secondary"
                          onClick={() => void openApplications(opportunity)}>
                          View applications
                        </button>
                        {opportunity.status === 'OPEN' && (
                          <button className="org-danger"
                            onClick={() => void handleCloseOpportunity(opportunity.id)}>
                            Close opportunity
                          </button>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {tab === 'applications' && (
              <section>
                <div className="org-section-heading">
                  <div>
                    <h2>
                      {selectedOpportunity
                        ? `Applications: ${selectedOpportunity.title}`
                        : 'Applications'}
                    </h2>
                    <p>Review volunteers who have applied to your opportunities.</p>
                  </div>
                  {selectedOpportunity && (
                    <button className="org-secondary"
                      onClick={() => {
                        setSelectedOpportunity(null)
                        setApplications([])
                        setTab('opportunities')
                      }}>
                      Back to opportunities
                    </button>
                  )}
                </div>

                {!selectedOpportunity ? (
                  <div className="org-panel">
                    <p>Select an opportunity under My opportunities to view its applications.</p>
                    <button className="org-primary" onClick={() => setTab('opportunities')}>
                      View my opportunities
                    </button>
                  </div>
                ) : applications.length === 0 ? (
                  <p className="org-empty">No applications have been submitted for this opportunity yet.</p>
                ) : (
                  <div className="org-application-list">
                    {applications.map(application => (
                      <article className="org-application-card" key={application.id}>
                        <div>
                          <h3>{application.volunteerName}</h3>
                          <p>{application.volunteerEmail}</p>
                          <p>{application.message || 'No message provided.'}</p>
                          <span className={`org-status ${application.status.toLowerCase()}`}>
                            {application.status}
                          </span>
                        </div>

                        {application.status === 'PENDING' && (
                          <div className="org-card-actions">
                            <button className="org-primary"
                              onClick={() => void handleApplicationAction(application.id, 'accept')}>
                              <CheckCircle2 size={16} /> Accept
                            </button>
                            <button className="org-danger"
                              onClick={() => void handleApplicationAction(application.id, 'reject')}>
                              <XCircle size={16} /> Reject
                            </button>
                          </div>
                        )}
                      </article>
                    ))}
                  </div>
                )}
              </section>
            )}
          </>
        )}
      </section>
    </main>
  )
}

export default OrganisationDashboardPage
