import { defineStore } from 'pinia'

export const useMapPanelStore = defineStore('ui', {
  state: () => ({
    isPanelCollapsed: false,
  }),
  actions: {
    togglePanel() {
      this.isPanelCollapsed = !this.isPanelCollapsed
    },
    setCollapse(collapse: boolean) {
      this.isPanelCollapsed = collapse
    },
  },
})
