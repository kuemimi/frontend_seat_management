<script setup lang="ts">
import { defineProps, ref, watch } from 'vue'

const props = withDefaults(
  defineProps<{
    currentPage: number
    totalPages: number
    onPageChange?: (page: number) => void
  }>(),
  {
    currentPage: 1,
    totalPages: 1,
  },
)

const currentPageNumber = ref(props.currentPage)

const handlePageChange = (page: number) => {
  if (page >= 1 && page <= props.totalPages && page !== props.currentPage) {
    props.onPageChange?.(page)
  }
}

const handleBlur = () => {
  if (String(currentPageNumber.value) === '') {
    currentPageNumber.value = props.currentPage
  } else {
    handlePageChange(currentPageNumber.value)
  }
}

watch(currentPageNumber, (val) => {
  if (String(val) === '') {
    return
  }
  if (val > props.totalPages) {
    currentPageNumber.value = props.totalPages
  }

  if (val < 1) {
    currentPageNumber.value = 1
  }
})

watch(
  () => props.currentPage,
  (newPage) => {
    currentPageNumber.value = newPage
  },
)
</script>

<template>
  <div class="flex w-fit items-center gap-2 rounded-md px-2">
    <!-- Prev -->
    <button
      :class="
        props.currentPage === 1
          ? 'text-gray-100/20'
          : 'hover:text-secondary cursor-pointer text-gray-100'
      "
      @click="handlePageChange(props.currentPage - 1)"
    >
      <v-icon name="md-navigatenext-sharp" flip="horizontal" />
    </button>

    <div class="flex items-center gap-2">
      <input
        @keydown.enter="handlePageChange(currentPageNumber)"
        @blur="handleBlur"
        v-model="currentPageNumber"
        :max="props.totalPages"
        class="w-auto rounded-md text-center text-[12px] text-gray-200 shadow-[inset_0px_0px_6px_1px_rgba(0,_0,_0,_0.5)] outline-none focus:border-none"
        size="3"
      />
    </div>
    <span class="text-[12px] text-gray-200">of {{ props.totalPages }}</span>

    <button
      :class="
        props.currentPage === props.totalPages
          ? 'text-gray-100/20'
          : 'hover:text-secondary cursor-pointer text-gray-100'
      "
      :disabled="props.currentPage === props.totalPages"
      @click="handlePageChange(props.currentPage + 1)"
    >
      <v-icon name="md-navigatenext-sharp" />
    </button>
  </div>
</template>

<style scoped></style>
