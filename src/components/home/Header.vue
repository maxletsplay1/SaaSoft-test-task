<template>
  <div class="flex justify-between">
    <h1 class="text-2xl font-bold">Учетные записи</h1>
    <Button
        icon="pi pi-plus"
        label="Создать"
        @click="accountStore.addAccount()"
    />
  </div>
</template>

<script setup lang="ts">
import {Button} from "primevue";
import {useAccountStore} from "@/stores/accountStore.ts";
const accountStore = useAccountStore()
</script>