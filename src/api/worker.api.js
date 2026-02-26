import api from './axios';

export const getAllWorkers = () => api.get('/workers');
export const getWorkersByFranchise = (franchiseId) => api.get(`/workers/franchise/${franchiseId}`);
export const getWorkerById = (id) => api.get(`/workers/${id}`);
export const createWorker = (data) => api.post('/workers', data);
export const updateWorker = (id, data) => api.put(`/workers/${id}`, data);
export const deleteWorker = (id) => api.delete(`/workers/${id}`);
export const updateMyProfile = (data) => api.put('/workers/me', data);
