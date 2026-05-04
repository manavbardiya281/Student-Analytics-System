import axios from 'axios';

const API_BASE = '/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const studentApi = {
  getAll: () => api.get('/students'),
  getHighRisk: () => api.get('/students/high-risk'),
  create: (student) => api.post('/students', student),
};

export default api;

