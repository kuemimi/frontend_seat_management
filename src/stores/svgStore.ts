import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useSvgStore = defineStore('svg', {
  state: () => ({
    svgRef: ref<SVGElement | null>(null),
  }),
  actions: {
    setSvgRef(el: SVGElement | null) {
      this.svgRef = el
    },
    getSvgRef() {
      return this.svgRef
    },
  },
})
