
import api from "./api";

const API_URL = "http://localhost:8080/api/employees";

// Get all employees
export const getAllEmployees = async () => {
    const response = await api.get(API_URL);
    return response.data;
};

// Add employee
export const addEmployee = async (employee) => {
    const response = await api.post(API_URL, employee);
    return response.data;
};

// Get employee by ID
export const getEmployeeById = async (id) => {
    const response = await api.get(`${API_URL}/${id}`);
    return response.data;
};

// Update employee
export const updateEmployee = async (id, employee) => {
    const response = await api.put(`${API_URL}/${id}`, employee);
    return response.data;
};

// Delete employee
export const deleteEmployee = async (id) => {
    const response = await api.delete(`${API_URL}/${id}`);
    return response.data;
};
