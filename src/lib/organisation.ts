
import { getAuthHeaders } from './auth'

const API = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8081'

export interface OrganisationProfile {
  id: number
  userId: number
  ownerName: string
  name: string
  description: string
  contactEmail: string
  phone: string
  location: string
  status: string
  createdAt: string
}

export interface OrganisationOpportunity {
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

export interface OrganisationApplication {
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

async function request<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const response = await fetch(`${API}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
      ...options.headers,
    },
  })

  const data = await response.json().catch(() => null)

  if (!response.ok) {
    throw new Error(
      data?.detail ||
      data?.message ||
      data?.title ||
      `Request failed (${response.status})`,
    )
  }

  return data as T
}

export function getOrganisationProfile() {
  return request<OrganisationProfile>('/api/organisations/me')
}

export function createOrganisationProfile(data: {
  name: string
  description: string
  contactEmail: string
  phone: string
  location: string
}) {
  return request<OrganisationProfile>('/api/organisations', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export function getOrganisationOpportunities() {
  return request<OrganisationOpportunity[]>('/api/opportunities/my')
}

export function createOrganisationOpportunity(data: {
  title: string
  description: string
  type: string
  location: string
  startDateTime: string
  endDateTime: string
  volunteersNeeded: number
}) {
  return request<OrganisationOpportunity>('/api/opportunities', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export function closeOrganisationOpportunity(id: number) {
  return request<OrganisationOpportunity>(`/api/opportunities/${id}/close`, {
    method: 'PATCH',
  })
}

export function getOpportunityApplications(id: number) {
  return request<OrganisationApplication[]>(
    `/api/opportunities/${id}/applications`,
  )
}

export function updateApplicationStatus(
  id: number,
  action: 'accept' | 'reject',
) {
  return request<OrganisationApplication>(
    `/api/applications/${id}/${action}`,
    { method: 'PATCH' },
  )
}
