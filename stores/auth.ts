import { defineStore } from 'pinia';
import api from '~/composables/useApi';
import type { Empleado, LoginPayload, LoginResponse, DecodedToken } from '~/types/empleado';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: null as string | null,
    user: null as DecodedToken | null
  }),
  persist: true,
  getters: {
    isAuthenticated: (state) => !!state.token
  },
  actions: {
    async login(payload: LoginPayload) {
      const { data } = await api.post('/employee/login', payload);
      this.token = data.token;
      const decoded = JSON.parse(atob(data.token.split('.')[1])) as DecodedToken;
      this.user = decoded;
    },
    async register(payload: Empleado) {
      await api.post('/employee/create', payload);
    },
    logout() {
      this.token = null;
      this.user = null;
    }
  }
});
