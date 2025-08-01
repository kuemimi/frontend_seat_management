<script setup lang="ts">
import { useMapPanelStore } from '@/stores/mapPanelStore'
import { useToolStore } from '@/stores/toolStore'
import { useFloorStore } from '@/stores/entityStores/floorStore'
import { computed } from 'vue'
const isCollapse = useMapPanelStore().isPanelCollapsed
const togglePanel = useMapPanelStore().togglePanel
const toolStore = useToolStore()
const resetSvg = computed(
  () => toolStore.resetSvg ?? (() => alert('Something went wrong with reset')),
)
const openAddWorkstation = computed(
  () =>
    toolStore.openAddWorkstationsModal ??
    (() => alert('Something went wrong with workstation modal')),
)

const floorStore = useFloorStore()
const isUploaded = computed(floorStore.isCurrentFloorUploaded)
</script>

<template>
  <section class="pointer-events-auto flex h-[24px] w-full">
    <div class="flex h-full grow justify-center px-1">
      <div class="bg-primary flex h-full w-auto min-w-4/5 gap-2 rounded-full px-2">
        <button @click="resetSvg" class="cursor-pointer text-white hover:text-gray-300">
          <v-icon name="md-resettv" />
        </button>
      </div>
    </div>
    <div class="bg-primary rounded-md border-l border-white px-1">
      <button
        @click="togglePanel"
        class="flex aspect-square w-[24px] cursor-pointer items-center justify-center"
      >
        <v-icon
          name="oi-sidebar-collapse"
          fill="white"
          class="size-full p-[5px]"
          :flip="isCollapse ? 'horizontal' : undefined"
        />
      </button>
    </div>
    <div class="[&>button]:animate-bounce hover:[&>button]:animate-none">
      <button
        @click="openAddWorkstation"
        v-if="!isUploaded"
        class="mx-2 cursor-pointer rounded-md bg-red-900 px-2"
      >
        <h2 class="whitespace-nowrap text-white">Need to upload floor</h2>
      </button>
    </div>
  </section>
</template>
