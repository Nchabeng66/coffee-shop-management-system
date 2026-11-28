
import { apiRequest } from './api.js';

export const menuService = {
  async getAll(signal) {
    return (await apiRequest('/api/menu', { signal })).data;
  },

  async getCategories(signal) {
    return (await apiRequest('/api/menu/categories', { signal })).data;
  },

  async getById(id, signal) {
    return (await apiRequest(`/api/menu/${encodeURIComponent(id)}`, { signal })).data;
  },

  // ----- staff only -----
  async create(item) {
    return (await apiRequest('/api/menu', {
      method: 'POST',
      body: item,
      auth: true
    })).data;
  },

  async update(id, item) {
    return (await apiRequest(`/api/menu/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: item,
      auth: true
    })).data;
  },

  async remove(id) {
    await apiRequest(`/api/menu/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      auth: true
    });
  }
};
