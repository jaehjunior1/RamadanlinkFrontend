
import { getAuthHeaders } from './auth'

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8081'

export interface Opportunity {
  id: number
  organisationId: number
  organisationName: string
  title: string
  description: string
  type: string
  location: string
  startDateTime: string
  endDateTime: string
  volunteersNeeded: number
  status: string
  createdAt: string
}

export interface VolunteerApplication {
  id: number
  opportunityId: number
  opportunityTitle: string
  volunteerId: number
  volunteerName: string
  volunteerEmail: string
  message: string
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED'
  createdAt: string
}

async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
      ...options.headers,
    },
  })

  const result = await response.json().catch(() => null)

  if (!response.ok) {
    throw new Error(
      result?.detail ||
        result?.message ||
        result?.title ||
        'Something went wrong. Please try again.',
    )
  }

  return result as T
}

export function getOpportunities() {
  return apiRequest<Opportunity[]>('/api/opportunities')
}

export function getMyApplications() {
  return apiRequest<VolunteerApplication[]>('/api/applications/my')
}

export function applyToOpportunity(
  opportunityId: number,
  message: string,
) {
  return apiRequest<VolunteerApplication>(
    `/api/opportunities/${opportunityId}/applications`,
    {
      method: 'POST',
      body: JSON.stringify({ message }),
    },
  )
}
