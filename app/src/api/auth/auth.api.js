import axios from "axios";
import { BASE_URL } from "../api.config";

export const createUser = async (userData) => {
  try {
    const response = await axios.post(`${BASE_URL}/auth/createUser`, userData);
    return response.data;
  } catch (error) {
    console.error("Error creating user:", error);
    throw error;
  }
};

export const loginUser = async (credentials) => {
  try {
    const response = await axios.post(`${BASE_URL}/auth/login`, credentials);
    return response.data;
  } catch (error) {
    console.error("Error logging in:", error);
    throw error;
  }
};