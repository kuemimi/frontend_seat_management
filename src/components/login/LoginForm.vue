<script setup lang="ts">
import { login } from '@/services/authService'
import type { LoginCredentials } from '@/types/auth'
import { reactive } from 'vue'

const credentials = reactive<LoginCredentials>({
  username: '',
  password: '',
})

const handleLogin = async () => {
  if (credentials.username && credentials.password) {
    try {
      await login(credentials)
      window.location.href = '/dashboard'
    } catch (error) {
      alert('Login form:' + error)
    }
  } else {
    alert('Invalid credentials')
  }
}
</script>

<template>
  <form @submit.prevent="handleLogin">
    <div class="mb-4">
      <label class="mb-1 block text-sm font-medium" for="username">Username</label>
      <input
        id="username"
        v-model="credentials.username"
        type="text"
        class="w-full rounded px-3 py-2 shadow-[inset_0px_0px_6px_0px_#000005] focus:shadow-[inset_0px_0px_6px_0px_#381f09] focus:outline-none"
        required
      />
    </div>

    <div class="mb-6">
      <label class="mb-1 block text-sm font-medium" for="password">Password</label>
      <input
        id="password"
        v-model="credentials.password"
        type="password"
        class="w-full rounded px-3 py-2 shadow-[inset_0px_0px_6px_0px_#000005] focus:shadow-[inset_0px_0px_6px_0px_#381f09] focus:outline-none"
        required
      />
    </div>

    <button
      type="submit"
      class="w-full rounded bg-blue-600 py-2 text-white transition hover:bg-blue-700"
    >
      Login
    </button>
  </form>
</template>
