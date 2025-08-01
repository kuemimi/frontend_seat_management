<script setup lang="ts"></script>
<template>
  <Transition name="fade-slide" appear>
    <div
      class="bg-primary absolute left-full z-[1000] ml-1 size-fit rounded-md px-2 py-1 text-[12px] text-white"
    >
      <div class="relative size-full">
        <div
          class="border-r-primary absolute top-1/2 right-full mr-1 size-0 -translate-y-1/2 border-y-8 border-r-8 border-y-transparent"
        ></div>
        <slot></slot>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.fade-slide-enter-from {
  opacity: 0;
  transform: translateX(-12px);
}
.fade-slide-enter-active {
  transition: all 0.3s ease;
}
.fade-slide-enter-to {
  opacity: 1;
  transform: translateX(0);
}
</style>
