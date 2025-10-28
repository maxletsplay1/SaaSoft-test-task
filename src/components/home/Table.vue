<template>
    <DataTable :value="accounts" tableStyle="min-width: 50rem">
      <Column header="Метки">
        <template #body="slotProps">
          <Textarea
              rows="1"
              class="w-56"
              :maxlength="50"
              v-model="slotProps.data.rawLabel"
              @blur="updateField(slotProps.data.id, 'rawLabel', slotProps.data.rawLabel)"
          />
        </template>
      </Column>

      <Column header="Тип записи">
        <template #body="slotProps">
          <Select
              class="w-56"
              optionLabel="label"
              optionValue="label"
              :options="selectOptions"
              v-model="slotProps.data.type"
              :invalid="slotProps.data.errors.type"
              @change="updateField(slotProps.data.id, 'type', slotProps.data.type)"
          />
        </template>
      </Column>

      <Column header="Логин">
        <template #body="slotProps">
          <InputText
              type="text"
              class="w-56"
              :maxlength="100"
              v-model="slotProps.data.login"
              :invalid="slotProps.data.errors.login"
              @blur="updateField(slotProps.data.id, 'login', slotProps.data.login)"
          />
        </template>
      </Column>

      <Column header="Пароль">
        <template #body="slotProps">
          <Password
              v-if="slotProps.data.type === 'Локальная'"
              toggleMask
              class="w-56"
              :maxlength="100"
              v-model="slotProps.data.password"
              :feedback="false"
              :invalid="slotProps.data.errors.password"
              @blur="updateField(slotProps.data.id, 'password', slotProps.data.password)"
          />
        </template>
      </Column>

      <Column header=" ">
        <template #body="slotProps">
          <Button
              icon="pi pi-trash"
              severity="danger"
              @click="accountStore.removeAccount(slotProps.data.id)"
              outlined
          />
        </template>
      </Column>
    </DataTable>
</template>

<script setup lang="ts">
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import InputText from 'primevue/inputtext'
import Textarea from 'primevue/textarea'
import Select from 'primevue/select'
import Password from 'primevue/password'
import Button from 'primevue/button'
import {computed, ref} from 'vue'
import { useAccountStore } from '@/stores/accountStore'

const accountStore = useAccountStore()
const accounts = computed(()=> accountStore.accounts)

const selectOptions = ref([
  { label: 'Локальная', slug: 'local' },
  { label: 'LDAP', slug: 'ldap' },
])

function updateField(id: number, field: string, value: any) {
  accountStore.updateField(id, field as any, value)
}
</script>
