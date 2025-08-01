import type { LoginCredentials } from '@/types/auth'
import { API_BASE_URL } from '@/config'
import { HttpStatusCode } from 'axios'
import { useUserStore } from '@/stores/userStore'

export const login = async (credentials: LoginCredentials) => {
  const res = await fetch(`${API_BASE_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
    credentials: 'include', // get the refresh token cookie
  })

  if (res.status === HttpStatusCode.Unauthorized) {
    alert('Bad credentials')
  }

  const data = await res.json()
  localStorage.setItem('accessToken', data.token)
  localStorage.setItem('user', JSON.stringify(data.user))
  useUserStore().setUser(data.user)
  return data
}

export const logout = async () => {
  try {
    await fetch(`${API_BASE_URL}/logout`, {
      method: 'POST',
      credentials: 'include',
    })

    localStorage.removeItem('accessToken')
    localStorage.removeItem('user')
    alert('logout success')
    window.location.href = '/login' // or use router.push('/login') if using Vue Router
  } catch (err) {
    console.error('Logout failed:', err)
  }
}
