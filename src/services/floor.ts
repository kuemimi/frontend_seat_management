import type { Floor, FloorForm } from '@/types/floor'
import { secureFetch } from './secure'
import { HttpStatusCode } from 'axios'

export const getAllFloors = async (): Promise<Floor[]> => {
  try {
    const response = await secureFetch('/floor', {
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
    console.error('Failed to fetch employees:', error)
    throw error
  }
}

export const getFloor = async (): Promise<Floor> => {
  try {
    const response = await secureFetch('/floor', {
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
    console.error('Failed to fetch employees:', error)
    throw error
  }
}

export const getFloorByLabel = async (label: string): Promise<Floor> => {
  try {
    const response = await secureFetch(`/floor/label/${label}`, {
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
    console.error('Failed to fetch employees:', error)
    throw error
  }
}

export const addFloor = async (floor: FloorForm): Promise<Floor> => {
  try {
    const response = await secureFetch('/floor', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(floor),
    })

    if (response.status === HttpStatusCode.Created) {
      return await response.json()
    } else if (response.status === HttpStatusCode.Conflict) {
      return await response.json().catch(() => null)
    }
    const errorData = await response.json().catch(() => ({}))
    console.error('Add floor failed', errorData)
    throw new Error(`Add floor failed with status ${response.status}`)
  } catch (error) {
    console.error('Failed to add workstation:', error)
    throw error
  }
}
