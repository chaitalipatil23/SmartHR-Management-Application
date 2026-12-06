import api from "./api";
const API_URL = "http://localhost:8080/api/payroll";

export const getAllPayroll = async () => {
  const response = await api.get(API_URL);
  return response.data;
};

export const addPayroll = async (payroll) => {
  const response = await api.post(API_URL, payroll);
  return response.data;
};

export const updatePayroll = async (id, payroll) => {
  const response = await api.put(`${API_URL}/${id}`, payroll);
  return response.data;
};

export const deletePayroll = async (id) => {
  const response = await api.delete(`${API_URL}/${id}`);
  return response.data;
};