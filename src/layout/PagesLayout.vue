<script setup lang="ts">
import Sidebar from '@/components/sidebar/SidebarNav.vue'
</script>

<template>
  <div class="flex size-full">
    <!-- <Navbar /> -->
    <Sidebar />
    <main class="min-w-0 grow p-4">
      <router-view />
    </main>
  </div>
</template>
