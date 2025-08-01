<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>
<template>
  <div class="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-8 text-center">
    <h1 class="mb-4 text-6xl font-bold text-red-500">404</h1>
    <p class="mb-6 text-xl text-gray-700">Page Not Found</p>
    <RouterLink to="/dashboard" class="text-blue-600 hover:underline">Go back home</RouterLink>
  </div>
</template>
