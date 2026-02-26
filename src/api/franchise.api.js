import api from './axios';

export const getAllFranchises = () => api.get('/franchises');
export const getFranchiseById = (id) => api.get(`/franchises/${id}`);
export const createFranchise = (data) => api.post('/franchises', data);
export const updateFranchise = (id, data) => api.put(`/franchises/${id}`, data);
export const deleteFranchise = (id) => api.delete(`/franchises/${id}`);
