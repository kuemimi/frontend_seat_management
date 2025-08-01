import { defineStore } from 'pinia'

export const useToolStore = defineStore('tools', {
  state: () => ({
    resetSvg: null as null | (() => void),
    openAddWorkstationsModal: null as null | (() => void),
  }),
  actions: {
    setResetSvg(reset: () => void) {
      this.resetSvg = reset
    },
    setOpenAddWorkstationsModal(openAddWorkstationsModal: () => void) {
      this.openAddWorkstationsModal = openAddWorkstationsModal
    },
    triggerResetSvg() {
      if (this.resetSvg) this.resetSvg()
    },
  },
})
