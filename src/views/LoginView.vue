<script setup lang="ts">
import LoginForm from '@/components/login/LoginForm.vue'
</script>

<template>
  <div class="relative flex size-full items-center justify-center bg-gray-100">
    <div class="absolute top-0 left-0 size-full bg-amber-200 sm:relative">
      <img src="@/assets/bg.jpg" alt="Login Background" class="h-full w-full object-cover" />
    </div>
    <div
      class="z-1 h-fit w-11/12 max-w-md rounded bg-white/90 p-5 shadow-md sm:flex sm:h-full sm:flex-col sm:justify-center"
    >
      <h1 class="mb-6 text-center text-2xl font-bold">Login</h1>
      <LoginForm />
    </div>
  </div>
</template>
