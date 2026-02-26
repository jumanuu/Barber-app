import api from './axios';

export const getAllAppointments = () => api.get('/appointments');
export const getAppointmentsByUser = (userId) => api.get(`/appointments/user/${userId}`);
export const getAppointmentsByWorker = (workerId, date) => {
  const params = date ? { date } : {};
  return api.get(`/appointments/worker/${workerId}`, { params });
};
export const getAppointmentsByFranchise = (franchiseId, date) => {
  const params = date ? { date } : {};
  return api.get(`/appointments/franchise/${franchiseId}`, { params });
};
export const createAppointment = (data) => api.post('/appointments', data);
export const updateAppointment = (id, data) => api.put(`/appointments/${id}`, data);
export const deleteAppointment = (id) => api.delete(`/appointments/${id}`);
export const getAvailableSlots = (workerId, date) => api.get('/appointments/slots', { params: { workerId, date } });
