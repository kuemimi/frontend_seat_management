<script setup lang="ts">
import { computed, ref } from 'vue'

interface Props {
  name: string
  label: string
  type?: string
  required?: boolean
}
const model = defineModel()
const props = withDefaults(defineProps<Props>(), {
  type: 'text',
  required: false,
})

const focus = ref<boolean>(false)
const isRaised = computed(() => focus.value || !!model.value)
</script>
<template>
  <div class="relative">
    <label
      ref="label"
      :for="props.name"
      :class="
        isRaised ? 'text-primary translate-y-[-10px] bg-white px-2 text-xs' : 'py-2 text-gray-400'
      "
      class="text-md pointer-events-none absolute left-2 transition-all duration-200 ease-in-out"
    >
      {{ props.label }}
    </label>
    <input
      v-model="model"
      :id="props.name"
      :name="props.name"
      :type="props.type"
      @focus="focus = true"
      @blur="focus = false"
      class="focus:outline-primary text-md text-primary w-full rounded-sm border border-gray-300 p-2 text-[14px]"
      :required="props.required"
    />
  </div>
</template>

<style scoped>
input:-webkit-autofill,
input:-webkit-autofill:hover,
input:-webkit-autofill:focus,
input:-webkit-autofill:active {
  -webkit-box-shadow: 0 0 0px 1000px white inset !important;
  box-shadow: 0 0 0px 1000px white inset !important;
  -webkit-text-fill-color: var(--color-primary) !important;
  transition: background-color 9999s ease-out;
  transition-delay: 9999s;
}
</style>
