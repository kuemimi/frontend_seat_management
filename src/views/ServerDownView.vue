<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()

const retry = () => {
  const redirectPath = route.query.redirect

  if (typeof redirectPath === 'string') {
    window.location.href = redirectPath
  } else {
    window.location.href = '/'
  }
}
</script>

<template>
  <div class="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-center p-6">
    <img
      src="https://cdn-icons-png.flaticon.com/512/5948/5948526.png"
      alt="Server Down"
      class="w-32 h-32 mb-6"
    />
    <h1 class="text-3xl font-bold text-red-600 mb-4">Server is Down</h1>
    <p class="text-gray-700 text-lg mb-6">
      We're currently unable to connect to the server. Please try again later or contact support if
      the issue persists.
    </p>
    <button
      @click="retry"
      class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
    >
      Retry
    </button>
  </div>
</template>
