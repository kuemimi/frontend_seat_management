<script setup lang="ts">
import MapOverlay from '@/components/map-components/MapOverlay.vue'
import MapPanel from '@/components/map-components/MapPanel.vue'
import SidePanel from '@/components/map-components/SidePanel.vue'
import { useFloorStore } from '@/stores/entityStores/floorStore'
import { useWorkstationStore } from '@/stores/entityStores/workstationStores'
import { useMapPanelStore } from '@/stores/mapPanelStore'
import { onMounted, onUnmounted } from 'vue'
onMounted(() => {
  try {
    useWorkstationStore().loadWorkstations()
    console.log('Loading floors from MapView')
    useFloorStore().loadFloors()
  } catch (error) {
    console.log(error)
  }
})
onUnmounted(() => {
  const mapStore = useMapPanelStore()
  mapStore.setCollapse(false)
})
</script>
<template>
  <div class="flex size-full gap-2">
    <div class="h-full min-w-0 grow rounded-md p-2 shadow-[0px_0px_10px_-7px_#050c1f]">
      <div class="relative size-full">
        <MapOverlay />
        <MapPanel />
      </div>
    </div>
    <SidePanel />
  </div>
</template>
