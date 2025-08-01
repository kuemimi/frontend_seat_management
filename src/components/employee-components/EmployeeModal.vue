<script setup lang="ts">
import Input from '@/components/input/FormInput.vue'
import { addEmployee } from '@/services/employeeService'
import type { Employee, EmployeeForm } from '@/types/employee'
import { ref } from 'vue'
interface Props {
  closeFn: () => void
  onEmployeeAdded: (employee: Employee) => void
}

const props = defineProps<Props>()

const employeeData = ref<EmployeeForm>({
  firstName: '',
  middleName: '',
  lastName: '',
  email: '',
})

const handleSubmit = () => {
  addEmployee(employeeData.value)
    .then((res) => {
      if (!res) {
        throw new Error('Failed to add employee')
      }
      props.onEmployeeAdded(res)
      props.closeFn()
    })
    .catch((err) => {
      alert('Error adding employee: ' + err.message)
    })
}
</script>
<template>
  <div class="size-full rounded-md p-6">
    <h2 class="mb-4 text-xl font-semibold">Add Employee</h2>
    <form @submit.prevent="handleSubmit" class="flex flex-col gap-4">
      <Input v-model="employeeData.firstName" name="fname" label="First Name" />
      <Input v-model="employeeData.middleName" name="mname" label="Middle Name" />
      <Input v-model="employeeData.lastName" name="lname" label="Last Name" />
      <Input v-model="employeeData.email" name="email" label="Email" />
      <button
        type="submit"
        class="bg-primary mt-4 w-fit cursor-pointer self-end rounded-md p-2 text-[14px] text-white hover:scale-102"
      >
        Add Employee
      </button>
    </form>
  </div>
</template>
