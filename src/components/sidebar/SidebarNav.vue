<script setup lang="ts">
import SidebarItem from '@/components/sidebar/SidebarItem.vue'
import { logout } from '@/services/authService'
import { useUserStore } from '@/stores/userStore'
import { ref } from 'vue'

const isCollapse = ref(true)

const collapse = () => {
  isCollapse.value = !isCollapse.value
}

const user = useUserStore().user

const handleLogout = async () => {
  try {
    await logout()
  } catch (err) {
    alert(err)
  }
}
</script>

<template>
  <nav
    class="group bg-primary flex h-full flex-col pt-1 shadow-[10px_0px_9px_-13px_#050612] duration-200"
  >
    <div
      class="bg-primary relative flex h-[48px] w-full items-center justify-center border-b border-white/40"
    >
      <button
        @click="collapse"
        :class="
          isCollapse
            ? '-translate-x-3/4 group-hover:-translate-x-1/2'
            : 'group-hover:-translate-x-3/4s -translate-x-1/2'
        "
        class="bg-primary absolute top-full left-full flex aspect-square w-[24px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full p-[5px] text-white shadow-[0px_0px_2px_0px_#8a8a8a] transition-all"
      >
        <v-icon
          name="co-expand-right"
          class="size-full"
          :flip="isCollapse ? undefined : 'horizontal'"
        />
      </button>
    </div>
    <div class="w-full py-5">
      <SidebarItem
        label="Dashboard"
        icon="MdDashboard"
        pathName="/dashboard"
        :is-collapse="isCollapse"
      />
      <SidebarItem label="Map" icon="BiMapFill" pathName="map" :is-collapse="isCollapse" />
      <SidebarItem
        label="Requests"
        icon="BiEnvelopePaperFill"
        pathName="requests"
        :is-collapse="isCollapse"
      />
      <SidebarItem
        label="Employees"
        icon="IoPeople"
        pathName="employees"
        :is-collapse="isCollapse"
      />
      <SidebarItem label="Users" icon="FaUsersCog" pathName="users" :is-collapse="isCollapse" />
    </div>
    <div class="flex w-full grow flex-col-reverse">
      <!-- <div></div> -->
      <SidebarItem
        class="cursor-pointer bg-[#0e214894] text-white shadow-[0px_-10px_9px_-15px_#050612] hover:bg-[#0e2148]"
        icon="HiSolidUserCircle"
        :label="user?.username ?? 'Guest'"
        :is-collapse="isCollapse"
        :onClick="handleLogout"
      />
    </div>
  </nav>
</template>

<style scoped></style>
