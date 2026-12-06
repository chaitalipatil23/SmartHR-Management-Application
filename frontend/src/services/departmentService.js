
import api from "./api";

const API_URL = "http://localhost:8080/api/departments";

// Get All Departments
export const getAllDepartments = async () => {
  const response = await api.get(API_URL);
  return response.data;
};

// Add Department
export const addDepartment = async (department) => {
  const response = await api.post(API_URL, department);
  return response.data;
};

// Get Department By ID
export const getDepartmentById = async (id) => {
  const response = await api.get(`${API_URL}/${id}`);
  return response.data;
};

// Update Department
export const updateDepartment = async (id, department) => {
  const response = await api.put(`${API_URL}/${id}`, department);
  return response.data;
};

// Delete Department
export const deleteDepartment = async (id) => {
  const response = await api.delete(`${API_URL}/${id}`);
  return response.data;
};