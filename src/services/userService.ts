import type { User } from '@/types/user'
import { HttpStatusCode } from 'axios'
import { secureFetch } from './secure'

export const getAllUsers = async (): Promise<User[]> => {
  try {
    const response = await secureFetch('/user', {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
    })

    if (response.status !== HttpStatusCode.Found) {
      const errorData = await response.json().catch(() => ({}))
      console.error('Fetch failed:', errorData)
      throw new Error(`Fetch failed with status ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error('Failed to fetch users:', error)
    throw error
  }
}
