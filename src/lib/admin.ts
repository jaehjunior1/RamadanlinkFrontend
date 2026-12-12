import { getAuthHeaders } from './auth'

const API = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8081'

export interface AdminOrganisation {
  id: number
  userId: number
  ownerName: string
  name: string
  description: string
  contactEmail: string
  phone: string
  location: string
  status: 'PENDING' | 'APPROVED' | 'REJECTED'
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

export function getAllOrganisations() {
  return request<AdminOrganisation[]>('/api/admin/organisations')
}

export function getPendingOrganisations() {
  return request<AdminOrganisation[]>('/api/admin/organisations/pending')
}

export function approveOrganisation(id: number) {
  return request<AdminOrganisation>(
    `/api/admin/organisations/${id}/approve`,
    { method: 'PATCH' },
  )
}

export function rejectOrganisation(id: number) {
  return request<AdminOrganisation>(
    `/api/admin/organisations/${id}/reject`,
    { method: 'PATCH' },
  )
}