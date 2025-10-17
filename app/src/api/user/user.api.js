import axios from "axios";

import { BASE_URL } from "../api.config";

export const getUserDetail = async (uuid) => {
  try {
    const response = await axios.get(`${BASE_URL}/user/getUserByID/${uuid}`);
    return response.data;
    } catch (error) {
    console.error("Error fetching user details:", error);
    throw error;
    }
};
