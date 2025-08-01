import { getAllFloors } from '@/services/floor'
import type { Floor } from '@/types/floor'
import { defineStore } from 'pinia'
import { useSvgStore } from '../svgStore'

export const useFloorStore = defineStore('floor', {
  state: () => ({
    floorsById: {} as Record<string, Floor>,
    floorsByLabel: {} as Record<string, Floor>,
    loaded: false as boolean,
  }),
  actions: {
    async loadFloors() {
      try {
        const floors = await getAllFloors()
        for (const floor of floors) {
          const id = floor.id
          if (id) this.floorsById[id] = floor

          this.floorsByLabel[floor.floorLabel] = floor
        }
        this.loaded = true
      } catch {
        this.loaded = false
        console.log('Something went wrong while loading the floors')
      }
    },
    isCurrentFloorUploaded() {
      const svg = useSvgStore().svgRef
      if (!svg) return false

      const floorLabel = svg.querySelector('g')?.id
      if (!floorLabel) return false

      return !!this.floorsByLabel[floorLabel]
    },
  },
})
