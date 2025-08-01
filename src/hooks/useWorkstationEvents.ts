import { useSvgStore } from '@/stores/svgStore'
import { useViewWorkstationStore } from '@/stores/viewWorkstationStore'
import { onUnmounted, watch } from 'vue'

export function useWorkstationEvents() {
  const svgStore = useSvgStore()
  let svgElement: SVGElement | null = null
  const viewWorkstation = useViewWorkstationStore()

  const onClick = (event: MouseEvent) => {
    event.stopPropagation()
    event.preventDefault()
    const g = event.currentTarget as SVGGElement
    const label = g.getAttribute('workstationId')
    console.log(label)
    viewWorkstation.setWorkstation(Number(label))
  }

  const stopWatching = watch(
    () => svgStore.svgRef,
    (svg) => {
      if (!svg && !svgElement) return

      svgElement = svg

      const gGroup = svg?.querySelectorAll('g[id*="seat"]') as NodeListOf<SVGGElement>
      gGroup?.forEach((g) => {
        g.addEventListener('click', onClick)
      })
    },
    { immediate: true },
  )

  onUnmounted(() => {
    if (svgStore.svgRef) {
      const gGroup = svgStore.svgRef?.querySelectorAll('g[id*="seat"]') as NodeListOf<SVGGElement>
      gGroup?.forEach((g) => {
        g.removeEventListener('click', onClick)
      })
    }
    stopWatching()
  })
}
