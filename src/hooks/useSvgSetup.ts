import { ref, watch, nextTick, type Ref, onUnmounted, computed } from 'vue'
import { useSvgStore } from '@/stores/svgStore'
import { useWorkstationStore } from '@/stores/entityStores/workstationStores'
import { useFloorStore } from '@/stores/entityStores/floorStore'

export const useSvgSetup = (svgContainer: Ref<HTMLElement | undefined>) => {
  const svgContent = ref('')
  const svgRef = ref<SVGElement | null>(null)
  const svgStore = useSvgStore()
  const isUploaded = ref<boolean>(false)
  const floorLabel = ref<string>('')

  const workstationStore = useWorkstationStore()
  const floorStore = useFloorStore()

  const floors = computed(() => floorStore.floorsByLabel)

  const loadSvg = async () => {
    const res = await fetch(new URL('@/assets/7th-Floor.svg', import.meta.url).href)
    svgContent.value = await res.text()
  }

  const configureSvg = async () => {
    await nextTick()
    const svg = svgContainer.value?.querySelector('svg')
    if (!svg) return

    const floor = (svg.querySelector('g') as SVGGElement)?.id
    floorLabel.value = floor

    svg.setAttribute('width', '100%')
    svg.setAttribute('height', '100%')
    svg.setAttribute('preserveAspectRatio', 'xMidYMid meet')
    svg.style.display = 'block'
    svg.querySelectorAll('g[id*="seat"]').forEach((g) => {
      g.classList.add('svg-g-element')

      const floorData = floors.value[floor]
      if (floorData) {
        const workstationLabel = (g.querySelector('text tspan') as SVGTSpanElement).innerHTML
        const workstation = workstationStore.getWorkstationByFloorAndLabel(
          floorData.floorLabel,
          workstationLabel,
        )
        g.setAttribute('workstationId', String(workstation.id))
      }
    })

    svgRef.value = svg
    svgStore.setSvgRef(svgRef.value)
  }

  const stopWatching = watch(svgContent, configureSvg)

  onUnmounted(() => {
    stopWatching()
  })
  return {
    svgContent,
    loadSvg,
    isUploaded,
  }
}
