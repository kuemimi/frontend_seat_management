<script setup lang="ts">
import { useMapPanelStore } from '@/stores/mapPanelStore'
import { useViewWorkstationStore } from '@/stores/viewWorkstationStore'
import { storeToRefs } from 'pinia'

const { workstation } = storeToRefs(useViewWorkstationStore())
const { isPanelCollapsed } = storeToRefs(useMapPanelStore())
</script>
<template>
  <Transition name="fade-slide" appear>
    <div
      class="bg-primary relative h-full rounded-md shadow-[0px_0px_10px_-6px_#050612] transition-all duration-100 ease-in-out"
      :class="[isPanelCollapsed ? 'w-0' : 'w-1/5 p-1']"
    >
      <h1 v-if="workstation !== null">{{ workstation.id }}</h1>
      <h1 v-if="workstation !== null">{{ workstation.label }}</h1>
    </div>
  </Transition>
</template>
<style scoped>
.fade-slide-enter-from {
  opacity: 0;
  width: 0;
}
.fade-slide-enter-active {
  transition: all 0.1s ease;
  overflow: hidden;
}
.fade-slide-enter-to {
  opacity: 1;
  width: 20%;
}
</style>
