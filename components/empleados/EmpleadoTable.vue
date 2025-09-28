<template>
  <div class="overflow-x-auto">
    <table class="table w-full">
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Usuario</th>
          <th>Ciudad</th>
          <th>Email</th>
          <th>Rol</th>
          <th class="text-center">Acciones</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="empleado in empleados" :key="empleado.id">
          <td>{{ empleado.nombre }} {{ empleado.apaterno }} {{ empleado.amaterno }}</td>
          <td>{{ empleado.usuario }}</td>
          <td>{{ empleado.ciudad }}</td>
          <td>{{ empleado.email }}</td>
          <td>{{ empleado.rol }}</td>
          <td class="flex justify-center gap-2">
            <button class="btn btn-sm btn-primary">Editar</button>
            <button class="btn btn-sm btn-error">Eliminar</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script lang="ts" setup>
  import type { Empleado } from '@/types/empleado';

  defineProps<{
    empleados: Empleado[];
  }>();
</script>
