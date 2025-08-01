<script setup lang="ts">
import Tooltip from '@/components/tooltip/TooltipComponent.vue'
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'

const props = withDefaults(
  defineProps<{
    label?: string
    pathName?: string
    icon?: string
    isCollapse?: boolean
    class?: string
    onClick?: () => void
  }>(),
  {
    label: '',
    icon: 'MdDashboard',
    isCollapse: true,
    string: '',
  },
)
// Optional fallbacks
const label = props.label ?? ''
const icon = computed(() =>
  (props.icon ?? 'MdDashboard').replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase(),
)
const isHovered = ref(false)

const router = useRouter()
const isActive = computed(() => {
  const current = router.currentRoute.value.path.replace(/^\/+/, '')
  const target = (props.pathName ?? '').replace(/^\/+/, '')
  return target && current === target
})
</script>

<template>
  <div class="group relative flex items-center">
    <component
      :is="pathName ? 'RouterLink' : 'button'"
      :to="pathName"
      :class="[
        props.class ?? (isActive ? 'bg-tertiary text-gray-100' : 'item bg-primary text-gray-400'),
        'flex w-full items-center overflow-hidden p-2 transition-all duration-200 ease-in-out',
        isCollapse ? 'max-w-10' : 'max-w-[200px] pr-5',
      ]"
      v-on="{ click: onClick }"
      @mouseenter="isHovered = true"
      @mouseleave="isHovered = false"
    >
      <v-icon
        :name="icon"
        :fill="isActive ? 'var(--color-gray-100)' : 'var(--color-gray-400)'"
        class="size-[20px]"
      />
      <span
        class="grow text-[14px]"
        :class="[isCollapse ? 'w-0 opacity-0' : 'pointer-events-none w-auto px-2 opacity-100']"
        >{{ label }}</span
      >
    </component>

    <Tooltip v-if="isHovered && isCollapse">
      <h1>{{ label }}</h1>
    </Tooltip>
  </div>
</template>

<style scoped>
.item:hover {
  background-color: #091b3d;
}

.item:hover svg {
  fill: #9dafd1;
}
</style>
