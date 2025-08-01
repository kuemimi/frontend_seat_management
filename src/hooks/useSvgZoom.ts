import { useSvgStore } from '@/stores/svgStore'
import { useToolStore } from '@/stores/toolStore'
import type { ViewBox } from '@/types/svg'
import { watch, onUnmounted, ref } from 'vue'

export function useSvgZoom(minScale = 0.5, maxScale = 4, step = 0.1) {
  const svgStore = useSvgStore()
  const setResetSvg = useToolStore().setResetSvg
  const originalViewBox = ref<ViewBox>()
  const viewBox = ref<ViewBox>()
  const isPanning = ref(false)

  let scale = 1
  let svgElement: SVGElement | null = null
  const panStart = { x: 0, y: 0 }
  const viewBoxStart = { x: 0, y: 0 }

  const viewBoxToString = ({ x, y, width, height }: ViewBox) => `${x} ${y} ${width} ${height}`

  const updateSvgViewBox = (vb: ViewBox) => {
    viewBox.value = vb
    svgElement?.setAttribute('viewBox', viewBoxToString(vb))
  }

  const animateViewBox = (from: ViewBox, to: ViewBox, duration = 100) => {
    const startTime = performance.now()

    const animate = (now: number) => {
      const t = Math.min((now - startTime) / duration, 1)
      const lerp = (a: number, b: number) => a + (b - a) * t

      updateSvgViewBox({
        x: lerp(from.x, to.x),
        y: lerp(from.y, to.y),
        width: lerp(from.width, to.width),
        height: lerp(from.height, to.height),
      })

      if (t < 1) requestAnimationFrame(animate)
    }

    requestAnimationFrame(animate)
  }

  const onWheel = (event: WheelEvent) => {
    if (!svgElement || !viewBox.value) return
    event.preventDefault()

    const direction = event.deltaY > 0 ? -1 : 1
    const newScale = Math.min(maxScale, Math.max(minScale, scale + direction * step))
    if (newScale === scale) return

    const scaleRatio = newScale / scale
    scale = newScale

    const { x, y, width, height } = viewBox.value
    const rect = svgElement.getBoundingClientRect()
    const offsetX = event.clientX - rect.left
    const offsetY = event.clientY - rect.top

    const svgX = x + (offsetX / rect.width) * width
    const svgY = y + (offsetY / rect.height) * height

    const newWidth = width / scaleRatio
    const newHeight = height / scaleRatio
    const newX = svgX - (offsetX / rect.width) * newWidth
    const newY = svgY - (offsetY / rect.height) * newHeight

    updateSvgViewBox({ x: newX, y: newY, width: newWidth, height: newHeight })
  }

  const onMouseDown = (event: MouseEvent) => {
    if (!svgElement || !viewBox.value) return

    event.preventDefault()
    isPanning.value = true
    panStart.x = event.clientX
    panStart.y = event.clientY
    viewBoxStart.x = viewBox.value.x
    viewBoxStart.y = viewBox.value.y
    svgElement.style.cursor = 'grabbing'
  }

  const onMouseMove = (event: MouseEvent) => {
    if (!isPanning.value || !svgElement || !viewBox.value) return

    const dx = event.clientX - panStart.x
    const dy = event.clientY - panStart.y
    const rect = svgElement.getBoundingClientRect()
    const moveX = (dx / rect.width) * viewBox.value.width
    const moveY = (dy / rect.height) * viewBox.value.height

    updateSvgViewBox({
      ...viewBox.value,
      x: viewBoxStart.x - moveX,
      y: viewBoxStart.y - moveY,
    })
  }

  const onMouseUp = () => {
    isPanning.value = false
    if (svgElement) svgElement.style.cursor = 'default'
  }

  const resetZoom = () => {
    if (!originalViewBox.value || !viewBox.value) return
    scale = 1
    animateViewBox({ ...viewBox.value }, { ...originalViewBox.value })
  }

  const stopWatching = watch(
    () => svgStore.svgRef,
    (svg) => {
      if (!svg) return

      svgElement = svg
      svgElement.addEventListener('wheel', onWheel, { passive: false })
      svgElement.addEventListener('mousedown', onMouseDown)
      svgElement.addEventListener('dblclick', resetZoom)
      window.addEventListener('mousemove', onMouseMove)
      window.addEventListener('mouseup', onMouseUp)

      const rawViewBox = svg.getAttribute('viewBox')
      if (rawViewBox) {
        const [x, y, width, height] = rawViewBox.split(' ').map(Number)
        const vb = { x, y, width, height }
        originalViewBox.value = { ...vb }
        viewBox.value = { ...vb }
      } else {
        console.warn('SVG element has no viewBox attribute.')
      }

      setResetSvg(resetZoom)
    },
    { immediate: true },
  )

  onUnmounted(() => {
    if (svgElement) {
      svgElement.removeEventListener('wheel', onWheel)
      svgElement.removeEventListener('mousedown', onMouseDown)
      svgElement.removeEventListener('dblclick', resetZoom)
    }
    window.removeEventListener('mousemove', onMouseMove)
    window.removeEventListener('mouseup', onMouseUp)
    stopWatching()
  })

  return { resetZoom }
}
