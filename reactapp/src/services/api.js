import axios from 'axios';

const BASE_URL = 'https://8080-caebdbaafaabacaabdbfafcadaacbcadfeccd.premiumproject.examly.io/api/clubs';

const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true
});

export const addClub = async (club) => {
  const response = await apiClient.post('/addClub', club);
  return response.data;
};

export const getAllClubs = async () => {
  const response = await apiClient.get('/allClubs');
  return response.data;
};

export const getClubById = async (id) => {
  const response = await apiClient.get(`/${id}`);
  return response.data;
};

export const getClubsByCategory = async (category) => {
  const response = await apiClient.get(`/byCategory?category=${category}`);
  return response.data;
};

export const getClubsSortedByMemberCount = async () => {
  const response = await apiClient.get('/sortedByMemberCount');
  return response.data;
};

export const updateClub = async (id, club) => {
  const response = await apiClient.put(`/${id}`, club);
  return response.data;
};

export const deleteClub = async (id) => {
  const response = await apiClient.delete(`/${id}`);
  return response.data;
};