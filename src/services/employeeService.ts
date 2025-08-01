import type { Employee, EmployeeForm, EmployeeResponse } from '@/types/employee'
import { HttpStatusCode } from 'axios'
import { secureFetch } from './secure'

export const getAllEmployees = async (): Promise<Employee[]> => {
  try {
    const response = await secureFetch('/employees', {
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

export const getEmployees = async (
  size: number,
  page: number,
  sort: { key: string; direction: 'asc' | 'desc' },
): Promise<EmployeeResponse> => {
  try {
    const response = await secureFetch(
      `/employees?size=${size}&page=${page}&sortBy=${sort.key}&sortDirection=${sort.direction}`,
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

export const addEmployee = async (employee: EmployeeForm): Promise<Employee> => {
  try {
    const response = await secureFetch('/employees', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(employee),
    })

    if (response.status !== HttpStatusCode.Created) {
      const errorData = await response.json().catch(() => ({}))
      console.error('Add employee failed:', errorData)
      throw new Error(`Add employee failed with status ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error('Failed to add employee:', error)
    throw error
  }
}
