import axios from 'axios';

const BASE_URL = 'https://8080-caebdbaafaabacaabdbfafcadaacbcadfeccd.premiumproject.examly.io/api/clubs';

// Create axios instance
const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // include cookies if backend uses session
});

// Function to get auth token from localStorage
const getAuthHeader = () => {
  const token = localStorage.getItem('token'); // or wherever you store JWT
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// Add a request interceptor to automatically include auth header
apiClient.interceptors.request.use(
  (config) => {
    config.headers = {
      ...config.headers,
      ...getAuthHeader(),
    };
    return config;
  },
  (error) => Promise.reject(error)
);

// ✅ API calls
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
