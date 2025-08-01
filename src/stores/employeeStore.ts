import type { Employee } from '@/types/employee'
import { defineStore } from 'pinia'

export const useModalStore = defineStore('modal', {
  state: () => ({
    employees: {} as Record<number, Employee>,
  }),
  actions: {
    addEmployee(employee: Employee) {
      this.employees[employee.id] = employee
    },
    removeEmployee(id: number) {
      delete this.employees[id]
    },
    updateEmployee(employee: Employee) {
      if (this.employees[employee.id]) {
        this.employees[employee.id] = employee
      }
    },
    getEmployee(id: number): Employee | undefined {
      return this.employees[id]
    },
  },
  getters: {
    allEmployees(): Employee[] {
      return Object.values(this.employees)
    },
    employeeCount(): number {
      return Object.keys(this.employees).length
    },
  },
})
