import { getAllWorkstation } from '@/services/workstation'
import type { Workstation } from '@/types/workstation'
import { defineStore } from 'pinia'
import { useFloorStore } from './floorStore'

export const useWorkstationStore = defineStore('workstation', {
  state: () => ({
    workstations: {} as Record<string, Workstation>,
    workstationsByFloorAndLabel: {} as Record<string, Workstation>,
    loaded: false as boolean,
  }),
  actions: {
    floorKey(floor: string, ws: string) {
      return `${floor}-${ws}`
    },
    async loadWorkstations() {
      try {
        const workstations = await getAllWorkstation()
        for (const ws of workstations) {
          const key = ws.id
          const floor = useFloorStore().floorsById[ws.floorId].floorLabel
          this.workstationsByFloorAndLabel[this.floorKey(floor, ws.label)] = ws
          this.workstations[key] = ws
        }
        this.loaded = true
      } catch {
        this.loaded = false
      }
    },
    getWorkstationByFloorAndLabel(floorLabel: string, workstationLabel: string) {
      return this.workstationsByFloorAndLabel[this.floorKey(floorLabel, workstationLabel)]
    },
  },
})
