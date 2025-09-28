<template>
  <form @submit="onSubmit" class="space-y-2">
    <BaseInput label="Usuario" placeholder="Escribe el Usuario" v-model="form.usuario" required />
    <BaseInput
      label="Password"
      placeholder="**********"
      v-model="form.password"
      type="password"
      required
    />
    <BaseButton type="submit" @click="onSubmit" class="mt-2"> Entrar </BaseButton>
  </form>
</template>

<script lang="ts" setup>
  import { reactive } from 'vue';
  import { useAuthStore } from '@/stores/auth';
  import type { LoginPayload } from '~/types/empleado';

  const auth = useAuthStore();

  const form = reactive<LoginPayload>({ usuario: '', password: '' });

  async function onSubmit(e: Event) {
    e.preventDefault();
    console.log('@@@ submit => login', form);
    try {
      await auth.login(form);
      navigateTo('/dashboard');
    } catch (error) {
      console.error('@@@ Error en el login', error);
    }
  }
</script>
