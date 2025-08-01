<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useSvgZoom } from '@/hooks/useSvgZoom'
import { useWorkstationEvents } from '@/hooks/useWorkstationEvents'
import Modal from '@/components/modal/ModalComponent.vue'
import { useToolStore } from '@/stores/toolStore'
import AddWorkstationModal from '@/components/map-components/modals/AddWorkstationModal.vue'
import { useSvgSetup } from '@/hooks/useSvgSetup'

const svgContainer = ref<HTMLElement>()
const { svgContent, loadSvg } = useSvgSetup(svgContainer)

const setOpenAddWorkstationModal = useToolStore().setOpenAddWorkstationsModal

const showAddWorkstationsModal = ref<boolean>(false)

const modalOnClose = () => {
  showAddWorkstationsModal.value = false
}

onMounted(async () => {
  await loadSvg()
  setOpenAddWorkstationModal(() => (showAddWorkstationsModal.value = true))
})

useSvgZoom()
useWorkstationEvents()
</script>

<template>
  <div
    class="size-full overflow-hidden rounded-md bg-gray-200 shadow-[inset_0px_0px_23px_-4px_#050c1f]"
  >
    <div ref="svgContainer" class="h-full w-full" v-html="svgContent"></div>
  </div>
  <Modal
    :close-on-background-click="true"
    class="size-1/2"
    :close-fn="modalOnClose"
    :show="showAddWorkstationsModal"
  >
    <AddWorkstationModal />
  </Modal>
</template>

<style>
.svg-g-element {
  cursor: pointer;
}

.svg-g-element:hover rect,
.svg-g-element:hover ellipse {
  fill: rgb(228, 233, 238);
}
</style>
