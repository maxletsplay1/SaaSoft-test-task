<template>
  <div class="flex flex-col gap-6 p-4">
    <Header/>
    <Message
        icon="pi pi-info-circle"
        severity="info"
    >
      Для указания меток одной пары логин/пароль используйте разделитель ;
    </Message>
    <Table/>
  </div>
</template>

<script setup lang="ts">
import Header from "@/components/home/Header.vue";
import Message from 'primevue/message';
import Table from "@/components/home/Table.vue";
</script>