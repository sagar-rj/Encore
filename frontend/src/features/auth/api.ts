import apiClient from '../../api/client'
import type { AuthValues, User } from '../../types'

export async function authenticate(mode: 'login' | 'register', values: AuthValues) {
  const { data } = await apiClient.post<{ user: User }>(`/auth/${mode}`, values)
  return data.user
}

export async function logout() {
  await apiClient.post('/auth/logout')
}
