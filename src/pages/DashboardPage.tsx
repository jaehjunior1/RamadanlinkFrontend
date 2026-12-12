import { getAuth } from '../lib/auth'
import VolunteerDashboardPage from './VolunteerDashboardPage'
import OrganisationDashboardPage from './OrganisationDashboardPage'
import AdminDashboardPage from './AdminDashboardPage'

function DashboardPage() {
  const user = getAuth()

  if (!user) return null

  if (user.role === 'VOLUNTEER') {
    return <VolunteerDashboardPage />
  }

  if (user.role === 'ORGANISATION') {
    return <OrganisationDashboardPage />
  }

  if (user.role === 'ADMIN') {
    return <AdminDashboardPage />
  }

  return null
}

export default DashboardPage