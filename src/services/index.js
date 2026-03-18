import api from './api';

export const projectService = {
  getAll: (category) =>
    api.get('/projects', { params: category && category !== 'all' ? { category } : {} }),

  // Admin
  adminGetAll:   (params = {}) => api.get('/admin/projects', { params }),
  adminCreate:   (fd) => api.post('/admin/projects', fd, { headers: { 'Content-Type': 'multipart/form-data' } }),
  adminUpdate:   (id, fd) => api.post(`/admin/projects/${id}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } }),
  adminDelete:   (id) => api.delete(`/admin/projects/${id}`),
  adminReorder:  (order) => api.post('/admin/projects/reorder', { order }),
};

export const serviceService = {
  getAll: () => api.get('/services'),

  // Admin
  adminGetAll:  () => api.get('/admin/services'),
  adminCreate:  (data) => api.post('/admin/services', data),
  adminUpdate:  (id, data) => api.put(`/admin/services/${id}`, data),
  adminDelete:  (id) => api.delete(`/admin/services/${id}`),
};

export const contactService = {
  submit: (data) => api.post('/contact', data),

  // Admin
  adminGetAll:     (params = {}) => api.get('/admin/contacts', { params }),
  adminGetOne:     (id) => api.get(`/admin/contacts/${id}`),
  adminMarkReply:  (id) => api.patch(`/admin/contacts/${id}/reply`),
  adminDelete:     (id) => api.delete(`/admin/contacts/${id}`),
  adminStats:      () => api.get('/admin/stats'),
};

export const authService = {
  login:  (data) => api.post('/auth/login', data),
  logout: () => api.post('/auth/logout'),
  me:     () => api.get('/auth/me'),
};
