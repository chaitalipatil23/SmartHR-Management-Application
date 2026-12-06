
import api from "./api";

const API_URL = "http://localhost:8080/api/leaves";

export const getAllLeaves = async () => {
  const response = await api.get(API_URL);
  return response.data;
};

export const applyLeave = async (leave) => {
  const response = await api.post(API_URL, leave);
  return response.data;
};

export const getLeaveById = async (id) => {
  const response = await api.get(`${API_URL}/${id}`);
  return response.data;
};

export const updateLeave = async (id, leave) => {
  const response = await api.put(`${API_URL}/${id}`, leave);
  return response.data;
};

export const deleteLeave = async (id) => {
  const response = await api.delete(`${API_URL}/${id}`);
  return response.data;
};
