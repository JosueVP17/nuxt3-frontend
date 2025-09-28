import { useAuthStore } from '~/stores/auth';

export default defineNuxtRouteMiddleware((to, from) => {
  const auth = useAuthStore();
  const publicPages = ['/', '/register'];

  if (!auth.isAuthenticated && !publicPages.includes(to.path)) {
    return navigateTo('/');
  }
});
