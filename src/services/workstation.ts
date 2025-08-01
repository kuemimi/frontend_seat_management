import type { EmployeeResponse } from '@/types/employee'
import { HttpStatusCode } from 'axios'
import { secureFetch } from './secure'
import type { Workstation, WorkstationForm } from '@/types/workstation'

export const getAllWorkstation = async (): Promise<Workstation[]> => {
  try {
    const response = await secureFetch('/workstation', {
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

export const getWorkstations = async (
  size: number,
  page: number,
  sort: { key: string; direction: 'asc' | 'desc' },
): Promise<EmployeeResponse> => {
  try {
    const response = await secureFetch(
      `/workstation?size=${size}&page=${page}&sortBy=${sort.key}&sortDirection=${sort.direction}`,
      {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
      },
    )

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

export const getWorkstation = async (id: number) => {
  try {
    const response = await secureFetch(`/workstation/${id}`, {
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

export const getWorkstationByFloorAndLabel = async (
  workstationLabel: string,
  floorLabel: string,
) => {
  try {
    const response = await secureFetch(`/workstation/${floorLabel}/${workstationLabel}`, {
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

export const addWorkstations = async (workstation: WorkstationForm[]): Promise<Workstation[]> => {
  try {
    const response = await secureFetch('/workstation/bulk', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(workstation),
    })

    if (response.status !== HttpStatusCode.Created) {
      const errorData = await response.json().catch(() => ({}))
      console.error('Add workstation failed:', errorData)
      throw new Error(`Add workstation failed with status ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error('Failed to add workstation:', error)
    throw error
  }
}
