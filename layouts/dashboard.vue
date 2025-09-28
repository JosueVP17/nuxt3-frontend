<template>
  <div class="min-h-screen flex flex-col bg-base-100">
    <div class="flex flex-1">
      <aside class="w-64 bg-primary text-primary-content flex flex-col justify-between">
        <div>
          <div class="p-4 text-xl font-bold border-b border-base-300">Panel</div>
          <nav class="flex-flex-col p-4 gap-2">
            <NuxtLink to="/dashboard/empleados" class="btn btn-ghost justify-start text-left">
              Empleados
            </NuxtLink>
          </nav>
        </div>
        <div class="p-r border-t border-base-300">
          <button class="btn btn-error w-full" @click="logout">Cerrar sesión</button>
        </div>
      </aside>

      <main class="flex-1 flex flex-col">
        <div class="flex-1 p-6 overflow-y-auto">
          <slot />
        </div>

        <footer class="p-4 bg-base-200 text-center text-sm text-neutral">
          Todos los derechos reservados. &copy; {{ year }}
        </footer>
      </main>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import { useAuthStore } from '~/stores/auth';

  const auth = useAuthStore();

  const logout = () => {
    auth.logout();
    navigateTo('/');
  };

  const year = new Date().getFullYear();
</script>
