<script setup lang="ts">
import { getAllUsers } from '@/services/userService'
import type { User } from '@/types/user'
import { computed, onMounted, ref } from 'vue'
import Table from '@/components/table/TableComponent.vue'
import TableContainer from '@/components/table/TableContainer.vue'
const users = ref([] as User[])

onMounted(async () => {
  try {
    const result = await getAllUsers()
    users.value = result
  } catch (err) {
    alert(err)
  }
})

const columns = [
  { key: 'userId', label: 'User ID' },
  { key: 'employeeId', label: 'Employee ID' },
  { key: 'name', label: 'Name' },
  { key: 'username', label: 'Username' },
  { key: 'role', label: 'Role' },
]

const data = computed(() =>
  users.value.map((u) => ({
    userId: u.userId,
    employeeId: u.employeeId,
    name: `${u.firstName} ${u.middleName?.charAt(0) || ''} ${u.lastName}`,
    username: u.username,
    role: u.role,
  })),
)
</script>
<template>
  <TableContainer>
    <Table :columns="columns" :data="data" />
  </TableContainer>
</template>
