<script setup lang="ts">
import { ref, computed, watchEffect } from 'vue'
import { getEmployees } from '@/services/employeeService'
import type { Employee } from '@/types/employee'
import Table from '@/components/table/TableComponent.vue'
import TableContainer from '@/components/table/TableContainer.vue'
import Pagination from '@/components/table/TablePagination.vue'
import { useRoute, useRouter } from 'vue-router'
import Modal from '@/components/modal/ModalComponent.vue'
import EmployeeModal from '@/components/employee-components/EmployeeModal.vue'

const route = useRoute()
const router = useRouter()
const employees = ref([] as Employee[])
const currentPage = ref(route.query.page ? Number(route.query.page) : 1)
const totalPage = ref(1)
const showAddEmployeeModal = ref(false)
const refreshKey = ref(0)
const sort = ref<{ key: string; direction: 'asc' | 'desc' }>({
  key: 'firstName',
  direction: 'asc',
})

const toggleAddEmployeeModal = () => {
  showAddEmployeeModal.value = !showAddEmployeeModal.value
}

const handlePageChange = (page: number) => {
  currentPage.value = page
  router.push({ query: { ...route.query, page: String(page) } })
}

watchEffect(async () => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const trigger = refreshKey.value
  console.log('Fetching employees for page:', currentPage.value)
  try {
    const page = currentPage.value
    const result = await getEmployees(20, page - 1, sort.value)
    employees.value = result.employees || []
    currentPage.value = result.currentPage + 1 || 1
    totalPage.value = result.totalPages
  } catch (err) {
    alert(err)
  }
})

const columns = [
  { key: 'id', label: 'ID', sortKey: 'id' },
  { key: 'name', label: 'Name', sortKey: 'firstName' },
  { key: 'email', label: 'Email', sortKey: 'email' },
  { key: 'createdOn', label: 'Created On', sortKey: 'createdOn' },
]

const data = computed(() =>
  employees.value.map((e) => ({
    id: e.id,
    name: `${e.firstName} ${e.middleName?.charAt(0) || ''} ${e.lastName}`,
    email: e.email,
    createdOn: e.createdOn,
  })),
)

const onEmployeeAdded = () => {
  refreshKey.value++
}

const onSortBy = (sortKey: string, sortDirection?: 'asc' | 'desc') => {
  console.log(sortDirection)
  if (sortDirection) {
    sort.value = { key: sortKey, direction: sortDirection }
  } else {
    sort.value = { key: sortKey, direction: sort.value.direction === 'asc' ? 'desc' : 'asc' }
  }

  console.log(sort.value)
}
</script>
<template>
  <TableContainer>
    <template #header>
      <div class="flex w-full justify-end py-1">
        <!-- <button
          @click="toggleAddEmployeeModal"
          class="text-primary flex cursor-pointer items-center gap-1 rounded-md bg-white px-1 shadow-[0px_0px_1px_0px_#000] hover:scale-102 hover:bg-gray-100"
        >
          <v-icon class="size-[16px]" fill="var(--color-primary)" name="fa-plus" /><span
            class="text-[12px]"
            >Add Employee</span
          >
        </button> -->
        <button
          @click="toggleAddEmployeeModal"
          class="text-primary cursor-pointer items-center rounded-md bg-white hover:bg-gray-100"
        >
          <v-icon fill="var(--color-primary)" name="fa-plus" />
        </button>
        <Pagination
          :current-page="currentPage"
          :total-pages="totalPage"
          @pageChange="handlePageChange"
        />
      </div>
    </template>
    <template #table>
      <Table
        :sort-key="sort.key"
        :sort-direction="sort.direction"
        :columns="columns"
        :data="data"
        @sort-by="onSortBy"
      />
    </template>
  </TableContainer>
  <Modal
    :show="showAddEmployeeModal"
    :close-fn="toggleAddEmployeeModal"
    position="right"
    :bg-opacity="0.1"
    class="h-full w-1/3 rounded-md bg-white p-4 shadow-[-4px_-2px_2px_-4px_#000000]"
  >
    <EmployeeModal :close-fn="toggleAddEmployeeModal" @employee-added="onEmployeeAdded" />
  </Modal>
</template>
