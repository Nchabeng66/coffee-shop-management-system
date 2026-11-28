import { apiRequest } from './api.js';

export const authService = {
  async login(username, password) {
    return (await apiRequest('/api/auth/login', { method: 'POST', body: { username, password } })).data;
  },

  async me(signal) {
    return (await apiRequest('/api/auth/me', { auth: true, signal })).data.user;
  }
};
