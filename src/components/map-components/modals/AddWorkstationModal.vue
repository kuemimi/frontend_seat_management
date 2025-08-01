<script setup lang="ts">
import { addFloor, getFloorByLabel } from '@/services/floor'
import { addWorkstations } from '@/services/workstation'
import { useSvgStore } from '@/stores/svgStore'
import type { WorkstationForm } from '@/types/workstation'
import { onMounted, ref, watchEffect } from 'vue'
import Modal from '@/components/modal/ModalComponent.vue'
import type { Floor } from '@/types/floor'

const svg = useSvgStore().svgRef
const workstations: WorkstationForm[] = []
const floor = ref<Floor>()

const floorAddAlert = ref<boolean>(false)

const handleAddWorkstations = (workstations: WorkstationForm[]) => {
  console.log(workstations)
  addWorkstations(workstations)
    .then((res) => {
      if (!res) {
        throw new Error('Failed to add employee')
      }
      alert('Successfully added workstations')
    })
    .catch((err) => {
      alert('Error adding workstations: ' + err.message)
    })
}

const handleAddFloor = () => {
  floorAddAlert.value = false
  if (!floor.value) return
  if (floor.value && floor.value.id) {
    const floorId = floor.value.id
    const updatedWorkstations = workstations.map((w) => ({ ...w, floorId }))
    handleAddWorkstations(updatedWorkstations)
  } else {
    addFloor({ floorLabel: floor.value?.floorLabel })
      .then((res) => {
        if (!res) {
          alert('Something went wrong while adding floor')
          throw new Error('Failed to add floor')
        }
        console.log('Res', res)

        handleAddWorkstations(workstations.map((w) => ({ ...w, floorId: res.id })))
      })
      .catch((err) => {
        alert('Error adding floor: ' + (err.response?.data || err.message))
      })
  }
}

watchEffect(() => {
  if (!svg) return
  const gGroup = svg.querySelectorAll('g g') as NodeListOf<SVGGElement>

  gGroup.forEach((g) => {
    if (g.id === 'bg') return
    const text = g.querySelector('text tspan')?.textContent?.trim()
    if (text) workstations.push({ label: text })
  })
})

onMounted(() => {
  if (!svg) return
  const gFloor = (svg.querySelector('g') as SVGGElement)?.id

  getFloorByLabel(gFloor)
    .then((res) => {
      if (!res) {
        alert('Something went wrong accessing fetched floor data.')
        return null
      }
      floor.value = res
    })
    .catch(() => {
      floor.value = { floorLabel: gFloor } as Floor
      console.log('floor.value ', floor.value)
    })
})
</script>

<template>
  <div class="flex size-full flex-col overflow-hidden rounded-md bg-white">
    <div class="bg-primary h-1/6 w-full p-2 text-white">
      <h1>{{ floor?.floorLabel }}</h1>
    </div>
    <ul class="flex min-h-0 grow flex-col overflow-auto p-2">
      <li v-for="(w, index) in workstations" :key="index">{{ w.label }}</li>
    </ul>
    <div class="flex h-1/5 w-full justify-end border-t border-gray-500 p-2">
      <button
        @click="() => (floorAddAlert = true)"
        class="bg-primary cursor-pointer rounded-md px-2 py-1 text-gray-200 hover:scale-[1.02] hover:text-white"
      >
        Add floor
      </button>
    </div>
  </div>
  <Modal
    :bg-opacity="0.5"
    class="size-1/4 overflow-hidden rounded-md bg-white"
    :show="floorAddAlert"
    :close-fn="() => (floorAddAlert = false)"
  >
    <div class="flex size-full flex-col">
      <div class="bg-primary flex items-center overflow-auto p-2 text-white">
        <h1>Floor Creation Alert</h1>
      </div>
      <div class="grow overflow-auto">
        <h1 class="font-semibold">Add {{ floor?.floorLabel }}?</h1>
      </div>
      <div class="border-primary/50 flex h-1/4 w-full justify-end gap-2 border-t p-1">
        <button
          class="cursor-pointer rounded-md bg-gray-500 px-2 text-white hover:bg-gray-600"
          @click="() => (floorAddAlert = false)"
        >
          Cancel
        </button>
        <button
          class="bg-primary cursor-pointer rounded-md px-2 text-white hover:scale-[1.02]"
          @click="handleAddFloor"
        >
          Confirm
        </button>
      </div>
    </div>
  </Modal>
</template>
