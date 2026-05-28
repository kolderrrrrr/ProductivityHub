import axios from 'axios';

export const api = axios.create({
  baseURL: '/api'
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('ph_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const resources = {
  dashboard: () => api.get('/dashboard').then((res) => res.data),
  list: (name, params = {}) => api.get(`/${name}`, { params }).then((res) => res.data),
  create: (name, data) => api.post(`/${name}`, data).then((res) => res.data),
  update: (name, id, data) => api.patch(`/${name}/${id}`, data).then((res) => res.data),
  remove: (name, id) => api.delete(`/${name}/${id}`),
  toggleHabit: (id, date) => api.post(`/habits/${id}/toggle`, { date }).then((res) => res.data)
};
