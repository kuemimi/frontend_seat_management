<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch, type CSSProperties } from 'vue'

type ModalPosition = 'top' | 'bottom' | 'right' | 'left' | 'center'
interface Props {
  show?: boolean
  closeFn: () => void
  position?: ModalPosition
  style?: CSSProperties
  class?: string
  bgColor?: string
  bgOpacity?: number
  closeOnBackgroundClick?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  show: false,
  position: 'center',
  bgColor: 'black',
  bgOpacity: 0.1,
  closeOnBackgroundClick: true,
})

const modalContainer = ref<HTMLElement | null>(null)

const pos = computed(() => ' modal-' + props.position)

const showContent = ref(false)

const visible = ref(false)

watch(
  () => props.show,
  (val) => {
    if (val) {
      visible.value = true
    } else {
      showContent.value = false
      setTimeout(() => {
        visible.value = false
      }, 200)
    }
  },
)

const afterEnter = () => {
  showContent.value = true
}

const internalClose = () => {
  showContent.value = false
  setTimeout(() => {
    visible.value = false
    props.closeFn() // trigger parent close only after animation
  }, 100) // match left-leave transition time
}

const handleBgClick = () => {
  if (props.closeOnBackgroundClick) {
    internalClose()
  }
}

onMounted(() => {
  const escHandler = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && props.show) props.closeFn()
  }
  document.addEventListener('keydown', escHandler)
  onBeforeUnmount(() => {
    document.removeEventListener('keydown', escHandler)
  })
})
</script>
<template>
  <teleport to="body">
    <Transition name="fade" @after-enter="afterEnter">
      <div v-if="visible" ref="modalContainer" class="fixed inset-0 z-10 size-full">
        <div
          class="fixed inset-0 size-full"
          :style="{ backgroundColor: props.bgColor, opacity: props.bgOpacity }"
          @click="handleBgClick"
        ></div>
        <Transition :name="props.position" appear>
          <div v-if="showContent" :class="props.class + pos" id="modal-content">
            <slot></slot>
          </div>
        </Transition>
      </div>
    </Transition>
  </teleport>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.1s ease-in-out;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Left modal */
.modal-left {
  position: absolute;
  inset: 50% auto auto 0;
  transform: translateY(-50%);
}

.left-enter-active,
.left-leave-active {
  transition: transform 0.2s ease-in-out;
}
.left-enter-from,
.left-leave-to {
  transform: translate(-100%, -50%);
}

/* Right modal */
.modal-right {
  position: absolute;
  inset: 50% 0 auto auto;
  transform: translateY(-50%);
}

.right-enter-active,
.right-leave-active {
  transition: transform 0.2s ease-in-out;
}
.right-enter-from,
.right-leave-to {
  transform: translate(100%, -50%);
}

/* Top modal */
.modal-top {
  position: absolute;
  inset: 0 auto 0 auto;
  transform: translateX(50%);
}

.top-enter-active,
.top-leave-active {
  transition: transform 0.2s ease-in-out;
}
.top-enter-from,
.top-leave-to {
  transform: translate(50%, -100%);
}

/* Bottom modal */
.modal-bottom {
  position: absolute;
  inset: auto auto 0 auto;
  transform: translateX(50%);
}

.bottom-enter-active,
.bottom-leave-active {
  transition: transform 0.2s ease-in-out;
}
.bottom-enter-from,
.bottom-leave-to {
  transform: translate(50%, 100%);
}

/* center modal */
.modal-center {
  position: absolute;
  inset: 50%;
  transform: translate(-50%, -50%);
}

.center-enter-active,
.center-leave-active {
  transition:
    opacity 0.2s ease-in-out,
    transform 0.2s ease-in-out;
}

.center-enter-from,
.center-leave-to {
  opacity: 0;
  transform: scale(1.2) translate(-40%, -40%);
}
</style>
