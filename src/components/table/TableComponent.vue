<script setup lang="ts">
import { type CSSProperties } from 'vue'

const props = withDefaults(
  defineProps<{
    columns: { key: string; label: string; sortKey?: string | undefined }[]
    data: Record<string, unknown>[]
    rowStyle?: CSSProperties
    sortDirection?: 'asc' | 'desc'
    sortKey?: string
    onSortBy?: (sortKey: string, sortDirection?: 'asc' | 'desc') => void
  }>(),
  {
    columns: () => [] as { key: string; label: string; sortKey: string }[],
    data: () => [] as Record<string, unknown>[],
  },
)
</script>
<template>
  <div class="overflow-x-auto" id="table-container">
    <table class="w-full">
      <thead class="text-[12px]">
        <tr>
          <th
            v-for="(col, index) in columns"
            class="sticky top-0 z-10 bg-gray-300 px-3 py-1 text-start"
            :class="[
              col.sortKey && 'cursor-pointer',
              col.sortKey === sortKey
                ? 'bg-gray-700 text-white hover:bg-gray-600'
                : 'hover:bg-gray-200',
            ]"
            :key="index"
            @click="props.onSortBy && col.sortKey && props.onSortBy(col.sortKey)"
          >
            <div class="flex gap-2">
              <span>{{ col.label }}</span>
              <div class="flex flex-col gap-0" v-if="col.sortKey" @click.stop>
                <v-icon
                  :class="
                    sortKey === col.sortKey
                      ? sortDirection === 'desc'
                        ? 'fill-white'
                        : 'fill-white/30 hover:fill-white/60'
                      : 'fill-primary/50 hover:fill-primary'
                  "
                  @click="
                    props.onSortBy &&
                    (sortDirection === 'asc' || sortKey !== col.key) &&
                    props.onSortBy(col.sortKey, 'desc')
                  "
                  class="size-[8px]"
                  name="bi-triangle-fill"
                />
                <v-icon
                  flip="vertical"
                  :class="
                    sortKey === col.sortKey
                      ? sortDirection === 'asc'
                        ? 'fill-white'
                        : 'fill-white/30 hover:fill-white/60'
                      : 'fill-primary/50 hover:fill-primary'
                  "
                  @click="
                    props.onSortBy &&
                    (sortDirection === 'desc' || sortKey !== col.key) &&
                    props.onSortBy(col.sortKey, 'asc')
                  "
                  class="size-[8px]"
                  name="bi-triangle-fill"
                />
              </div>
            </div>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr
          class="border-b border-gray-300 text-[12px] text-gray-800"
          v-for="(d, index) in props.data"
          :key="index"
          :style="props.rowStyle"
        >
          <td
            v-for="(col, index) in columns"
            class="px-4 py-1"
            :class="col.sortKey === sortKey && 'bg-gray-100'"
            :key="index"
          >
            {{ d[col.key] }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
#table-container {
  scrollbar-width: thin; /* For Firefox */
  scrollbar-color: #060f4d91 #f1f1f1; /* For Firefox */
}
</style>
