// src/services/api.js

import apiClient from "./axiosConfig";

// 🔹 Get all users
export const getUsers = async () => {
  const response = await apiClient.get("/");
  return response.data;
};

// 🔹 Get user by ID
export const getUserById = async (id) => {
  const response = await apiClient.get(`/${id}`);
  return response.data;
};

// 🔹 Register user
export const createUser = async (data) => {
  const response = await apiClient.post("/register", data);
  return response.data;
};

// 🔹 Update user
export const updateUser = async (id, data) => {
    console.log(data)
  const response = await apiClient.patch(`/${id}`, data);
  return response.data;
};

// 🔹 Delete user 
export const deleteUser = async (id) => {
  const response = await apiClient.delete(`/${id}`);
  return response.data;
};

// 🔹 Login
export const loginUser = async (data) => {
  const response = await apiClient.post("/login", data);
  return response.data;
};

// 🔹 Check logged-in user
export const checkUser = async () => {
  const response = await apiClient.get("/checkUser");
  return response.data;
};

// 🔹 Logout (if backend clears cookie)
export const logoutUser = async () => {
  const response = await apiClient.post("/logout");
  return response.data;
};