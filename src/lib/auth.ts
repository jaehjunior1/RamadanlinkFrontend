
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8081'

export interface AuthResponse {
  token: string
  tokenType: string
  userId: number
  fullName: string
  email: string
  role: 'VOLUNTEER' | 'ORGANISATION' | 'ADMIN'
}

const STORAGE_KEY = 'ramadanlink_auth'

export function saveAuth(auth: AuthResponse) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(auth))
}

export function getAuth(): AuthResponse | null {
  const saved = localStorage.getItem(STORAGE_KEY)

  if (!saved) return null

  try {
    return JSON.parse(saved) as AuthResponse
  } catch {
    localStorage.removeItem(STORAGE_KEY)
    return null
  }
}

export function logout() {
  localStorage.removeItem(STORAGE_KEY)
}

export function getAuthHeaders(): HeadersInit {
  const auth = getAuth()

  return auth
    ? { Authorization: `${auth.tokenType || 'Bearer'} ${auth.token}` }
    : {}
}

async function sendAuthRequest(
  endpoint: string,
  data: Record<string, string>,
): Promise<AuthResponse> {
  const response = await fetch(`${API_BASE_URL}/api/auth/${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })

  const result = await response.json().catch(() => null)

  if (!response.ok) {
    const message =
      result?.detail ||
      result?.message ||
      result?.title ||
      'Authentication failed. Please try again.'

    throw new Error(message)
  }

  return result as AuthResponse
}

export function registerUser(data: {
  fullName: string
  email: string
  password: string
  role: 'VOLUNTEER' | 'ORGANISATION'
}) {
  return sendAuthRequest('register', data)
}

export function loginUser(data: {
  email: string
  password: string
}) {
  return sendAuthRequest('login', data)
}
