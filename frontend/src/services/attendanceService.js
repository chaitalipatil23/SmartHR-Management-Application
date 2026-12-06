import api from "./api";

const API_URL = "http://localhost:8080/api/attendance";

// Get all attendance records
export const getAllAttendance = async () => {
  const response = await api.get(API_URL);
  return response.data;
};

// Mark attendance
export const markAttendance = async (attendance) => {
  const response = await api.post(API_URL, attendance);
  return response.data;
};

// Get attendance by ID
export const getAttendanceById = async (id) => {
  const response = await api.get(`${API_URL}/${id}`);
  return response.data;
};

// Update attendance
export const updateAttendance = async (id, attendance) => {
  const response = await api.put(`${API_URL}/${id}`, attendance);
  return response.data;
};

// Delete attendance
export const deleteAttendance = async (id) => {
  const response = await api.delete(`${API_URL}/${id}`);
  return response.data;
};