import { defineStore } from 'pinia'
import type { Component } from 'vue'

type Position = 'center' | 'top' | 'bottom' | 'left' | 'right'

export const useModalStore = defineStore('modal', {
  state: () => ({
    position: 'center' as Position,
    show: false,
    modalContent: null as Component | null,
    backgroundOpacity: 0,
    closeOnOutsideClick: true,
    onOpen: '',
    onClose: '',
  }),
  actions: {
    openModal({
      position = 'center',
      modalContent,
      backgroundOpacity = 0.7,
      closeOnOutsideClick = true,
    }: {
      position?: Position
      modalContent: Component
      backgroundOpacity?: number
      closeOnOutsideClick?: boolean
    }) {
      this.position = position
      this.show = true
      this.modalContent = modalContent
      this.backgroundOpacity = backgroundOpacity
      this.closeOnOutsideClick = closeOnOutsideClick
    },
    closeModal() {
      this.position = 'center'
      this.show = false
      this.modalContent = null
      this.backgroundOpacity = 0
      this.closeOnOutsideClick = true
    },
  },
})
