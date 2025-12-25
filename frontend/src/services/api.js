import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Admin APIs
export const adminLogin = (credentials) => {
  return api.post('/admin/login', credentials);
};

export const registerAdmin = (adminData) => {
  return api.post('/admin/register', adminData);
};

// Company APIs
export const getAllCompanies = () => {
  return api.get('/companies');
};

export const getCompanyById = (id) => {
  return api.get(`/companies/${id}`);
};

export const createCompany = (companyData) => {
  return api.post('/companies', companyData);
};

export const updateCompany = (id, companyData) => {
  return api.put(`/companies/${id}`, companyData);
};

export const deleteCompany = (id) => {
  return api.delete(`/companies/${id}`);
};

// Hiring Data APIs
export const getHiringDataByCompany = (companyId) => {
  return api.get(`/hiring-data/company/${companyId}`);
};

export const createHiringData = (hiringData) => {
  return api.post('/hiring-data', hiringData);
};

export const deleteHiringData = (id) => {
  return api.delete(`/hiring-data/${id}`);
};

// Job Role APIs
export const getJobRolesByCompany = (companyId) => {
  return api.get(`/job-roles/company/${companyId}`);
};

export const createJobRole = (jobRoleData) => {
  return api.post('/job-roles', jobRoleData);
};

export const updateJobRole = (id, jobRoleData) => {
  return api.put(`/job-roles/${id}`, jobRoleData);
};

export const deleteJobRole = (id) => {
  return api.delete(`/job-roles/${id}`);
};

export default api;