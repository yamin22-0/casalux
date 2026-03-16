import axios from 'axios';

const BASE_URL = 'http://localhost:3001';

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' }
});

// Houses
export const getHouses = () => api.get('/houses');
export const getHouseById = (id) => api.get(`/houses/${id}`);
export const createHouse = (data) => api.post('/houses', data);
export const updateHouse = (id, data) => api.put(`/houses/${id}`, data);
export const deleteHouse = (id) => api.delete(`/houses/${id}`);

// Users
export const getUsers = () => api.get('/users');
export const getUserById = (id) => api.get(`/users/${id}`);
export const createUser = (data) => api.post('/users', data);
export const getUserByEmail = (email) => api.get(`/users?email=${email}`);

// Admins
export const getAdmins = () => api.get('/admins');
export const getAdminByEmail = (email) => api.get(`/admins?email=${email}`);

// Bookings
export const getBookings = () => api.get('/bookings');
export const getBookingsByUser = (userId) => api.get(`/bookings?userId=${userId}`);
export const getBookingsByHouse = (houseId) => api.get(`/bookings?houseId=${houseId}`);
export const createBooking = (data) => api.post('/bookings', data);
export const updateBooking = (id, data) => api.put(`/bookings/${id}`, data);
export const deleteBooking = (id) => api.delete(`/bookings/${id}`);

// Issues
export const getIssues = () => api.get('/issues');
export const getIssuesByUser = (userId) => api.get(`/issues?userId=${userId}`);
export const createIssue = (data) => api.post('/issues', data);
export const updateIssue = (id, data) => api.put(`/issues/${id}`, data);

export default api;
