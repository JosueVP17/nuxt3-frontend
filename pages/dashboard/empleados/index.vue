<template>
  <div>
    <div class="flex justify-between items-center mb-4">
      <h1 class="text-2xl font-bold">Empleados</h1>
      <button class="btn btn-primary">Crear empleado</button>
    </div>

    <EmpleadoTable :empleados="empleados" />
  </div>
</template>

<script lang="ts" setup>
  import EmpleadoTable from '~/components/empleados/EmpleadoTable.vue';
  import { useEmpleados } from '@/composables/useEmpleados';
  import type { Empleado } from '~/types/empleado';

  definePageMeta({
    layout: 'dashboard',
    middleware: 'auth'
  });

  const { getAll } = useEmpleados();
  const empleados = ref<Empleado[]>([]);

  async function loadEmpleados() {
    empleados.value = await getAll();
  }

  onMounted(() => {
    loadEmpleados();
  });
</script>
