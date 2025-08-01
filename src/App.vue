<script setup lang="ts">
import { onMounted } from 'vue'
import { useUserStore } from './stores/userStore'

onMounted(() => {
  const savedUser = localStorage.getItem('user')
  if (savedUser) {
    useUserStore().setUser(JSON.parse(savedUser))
  }
})
</script>

<template>
  <div class="relative h-dvh w-dvw">
    <RouterView />
  </div>
</template>

<style scoped></style>
