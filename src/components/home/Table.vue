<template>
  <DataTable :value="products" tableStyle="min-width: 50rem">
    <Column header="Метки">
      <template #body="slotProps">
        <Textarea
            type="text"
            rows="1"
            class="w-full md:w-56"
        />
      </template>
    </Column>
    <Column header="Тип записи">
      <template #body="slotProps">
        <Select
            :options="selectOptions"
            type="text"
            optionLabel="label"
            class="w-full md:w-56"
        />
      </template>
    </Column>
    <Column header="Логин">
      <template #body="slotProps">
        <InputText
            type="text"
            class="w-full md:w-56"
        />
      </template>
    </Column>
    <Column header="Пароль">
      <template #body="slotProps">
        <Password
            toggleMask
            type="text"
        />
      </template>
    </Column>
    <Column>
      <template #body="slotProps">
        <Button
            icon="pi pi-trash"
            severity="danger"
        />
      </template>
    </Column>
  </DataTable>
</template>

<script setup lang="ts">
import DataTable from 'primevue/datatable';
import Column from 'primevue/column';
import InputText from 'primevue/inputtext';
import {Textarea} from "primevue";
import Select from 'primevue/select';
import Password from 'primevue/password';
import {Button} from "primevue";

import {ref} from "vue";

const products = ref([{}])
const selectOptions = ref([
  {
    label: 'Локальная',
    slug: 'local'
  },
  {
    label: 'LDAP',
    slug: 'ldap'
  }
])
</script>