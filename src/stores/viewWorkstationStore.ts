import type { Workstation } from '@/types/workstation'
import { defineStore } from 'pinia'
import { useWorkstationStore } from './entityStores/workstationStores'

export const useViewWorkstationStore = defineStore('view', {
  state: () => ({
    workstation: null as Workstation | null,
  }),
  actions: {
    setWorkstation(id: number) {
      this.workstation = useWorkstationStore().workstations[id]
    },
  },
})
