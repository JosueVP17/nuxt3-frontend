<template>
  <form @submit="onSubmit" class="grid gap-3">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-2">
      <BaseInput label="Nombre" v-model="form.nombre" required />
      <BaseInput label="A. Paterno" v-model="form.apaterno" required />
      <BaseInput label="A. Materno" v-model="form.amaterno" />
    </div>
    <div>
      <BaseInput label="Dirección" v-model="form.direccion" required />
    </div>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-2">
      <BaseInput label="Teléfono" v-model="form.telefono" required />
      <BaseInput label="Ciudad" v-model="form.ciudad" required />
      <BaseInput label="Estado" v-model="form.estado" required />
    </div>
    <div>
      <BaseInput label="Email" v-model="form.email" type="email" required />
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
      <BaseInput label="Usuario" v-model="form.usuario" required />
      <BaseInput label="Contraseña" type="password" v-model="form.password" required />
    </div>
    <BaseButton type="submit" @click="onSubmit" class="mt-2">Registrarse</BaseButton>
  </form>
</template>

<script setup lang="ts">
  import { reactive, ref } from 'vue';
  import type { Empleado } from '~/types/empleado';
  import { useAuthStore } from '@/stores/auth';

  const auth = useAuthStore();

  const form = reactive<Empleado>({
    nombre: '',
    apaterno: '',
    amaterno: '',
    direccion: '',
    telefono: '',
    ciudad: '',
    estado: '',
    email: '',
    usuario: '',
    password: '',
    rol: 'empleado'
  });

  const success = ref(false);

  async function onSubmit(e: Event) {
    e.preventDefault();
    try {
      await auth.register(form);
      success.value = true;
      navigateTo('/');
    } catch (error) {
      console.error('Error en el registro', error);
    }
  }
</script>
