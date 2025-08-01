export interface Employee {
  id: number
  firstName: string
  middleName: string
  lastName: string
  email: string
  createdOn: Date
}

export interface EmployeeResponse {
  employees: Employee[]
  currentPage: number
  totalPages: number
  totalCount: number
  pageSize: number
}

export interface EmployeeForm {
  firstName: string
  middleName?: string
  lastName: string
  email: string
}
