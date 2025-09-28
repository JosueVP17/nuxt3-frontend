<template>
  <h1 class="text-2xl font-bold">Bienvenido {{ user?.nombre }}</h1>
  <p class="mt-2">Rol: {{ user?.rol }}</p>
</template>

<script lang="ts" setup>
  import { useAuthStore } from '~/stores/auth';

  const auth = useAuthStore();
  const user = auth.user;

  definePageMeta({
    layout: 'dashboard',
    middleware: 'auth'
  });
</script>
