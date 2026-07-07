import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
});

// Lead APIs
export const getLeads = () => api.get('/leads');
export const getLead = (id) => api.get(`/leads/${id}`);
export const createLead = (data) => api.post('/leads', data);
export const updateLead = (id, data) => api.put(`/leads/${id}`, data);
export const deleteLead = (id) => api.delete(`/leads/${id}`);

// Communication APIs
export const getCommunications = (leadId) => api.get(`/leads/${leadId}/communications`);
export const addCommunication = (leadId, data) => api.post(`/leads/${leadId}/communications`, data);

export default api;