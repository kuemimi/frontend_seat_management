import { API_BASE_URL } from '@/config'
import { logout } from './authService'

export const secureFetch = async (url: string, options: RequestInit = {}) => {
  const accessToken = localStorage.getItem('accessToken')
  let res = await fetch(`${API_BASE_URL.replace(/\/$/, '')}/${url.replace(/^\/?/, '')}`, {
    ...options,
    headers: {
      ...(options.headers || {}),
      Authorization: `Bearer ${accessToken}`,
    },
  })

  if (res.status === 401) {
    // try to refresh token
    console.log('Refreshing token')
    const refreshRes = await fetch(`${API_BASE_URL.replace(/\/$/, '')}/refresh-token`, {
      method: 'POST',
      credentials: 'include',
    })
    if (refreshRes.ok) {
      const data = await refreshRes.json()
      localStorage.setItem('accessToken', data.accessToken)

      // retry original request
      res = await fetch(`${API_BASE_URL.replace(/\/$/, '')}/${url.replace(/^\/?/, '')}`, {
        ...options,
        headers: {
          ...(options.headers || {}),
          Authorization: `Bearer ${data.accessToken}`,
        },
      })
    } else {
      // refresh failed — logout user
      logout()
    }
  }

  return res
}
