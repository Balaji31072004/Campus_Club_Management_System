// src/api.js
import axios from "axios";

const API_BASE_URL = "https://8080-caebdbaafaabacaabdbfafcadaacbcadfeccd.premiumproject.examly.io/api/clubs";

// ✅ Create an Axios instance for cleaner calls
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

// ✅ Add a new club
export const addClub = async (club) => {
  try {
    const response = await api.post("/addClub", club);
    return response.data;
  } catch (error) {
    console.error("❌ Error adding club:", error);
    throw error;
  }
};

// ✅ Get all clubs
export const getAllClubs = async () => {
  try {
    const response = await api.get("/allClubs");
    return response.data;
  } catch (error) {
    console.error("❌ Error fetching clubs:", error);
    throw error;
  }
};

// ✅ Get club by ID
export const getClubById = async (id) => {
  try {
    const response = await api.get(`/${id}`);
    return response.data;
  } catch (error) {
    console.error(`❌ Error fetching club with ID ${id}:`, error);
    throw error;
  }
};

// ✅ Update a club
export const updateClub = async (id, club) => {
  try {
    const response = await api.put(`/${id}`, club);
    return response.data;
  } catch (error) {
    console.error(`❌ Error updating club with ID ${id}:`, error);
    throw error;
  }
};

// ✅ Delete a club
export const deleteClub = async (id) => {
  try {
    const response = await api.delete(`/${id}`);
    return response.data;
  } catch (error) {
    console.error(`❌ Error deleting club with ID ${id}:`, error);
    throw error;
  }
};
