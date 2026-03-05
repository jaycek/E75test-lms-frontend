import axios from "axios";
import { useNavigate } from "react-router-dom";
const API_URL = import.meta.env.VITE_API_URL;

const apiClient = axios.create({
  baseURL: `${API_URL}/users`,
  withCredentials: true, // 🔥 required for cookies
  headers: {
    "Content-Type": "application/json",
  },
});

// Optional: response interceptor for handling 401 globally
// apiClient.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response?.status === 401) {
//       console.log("Unauthorized - redirect to login");
//       // you could auto-redirect here
//       const navigate =useNavigate()
//       navigate("/login")
//     }
//     return Promise.reject(error);
//   }
// );

export default apiClient;