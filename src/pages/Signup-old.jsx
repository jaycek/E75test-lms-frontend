import React, { useState, useEffect } from "react";
import { createUser, updateUser } from "../services/userapi";
import { useNavigate } from "react-router-dom";

const UserForm = ({ selectedUser, refreshUsers, closeEdit }) => {
  const navigate = useNavigate();

  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });

  // 🔥 If editing, preload form
  useEffect(() => {
    if (selectedUser) {
      setData({
        name: selectedUser.name || "",
        email: selectedUser.email || "",
        password: "", // do NOT preload password
      });
    }
  }, [selectedUser]);

  const handleChange = (event) => {
    setData((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      if (selectedUser) {
        // 🔹 EDIT MODE
        await updateUser(selectedUser._id, data);
        alert("User updated successfully");
        closeEdit?.(); // optional callback
      } else {
        // 🔹 CREATE MODE
        await createUser(data);
        alert("Signup success");
        navigate("/login"); // only for signup page
      }

      refreshUsers?.(); // refresh dashboard list if provided

      setData({ name: "", email: "", password: "" });

    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md">

        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
          {selectedUser ? "Edit User" : "Create an Account"}
        </h1>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-600">Name</label>
            <input
              type="text"
              name="name"
              value={data.name}
              onChange={handleChange}
              placeholder="John Doe"
              className="border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-600">Email</label>
            <input
              type="email"
              name="email"
              value={data.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              required
            />
          </div>

          {/* 🔥 Only show password in create mode OR allow update if needed */}
          {!selectedUser && (
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-600">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={data.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                required
              />
            </div>
          )}

          <button
            type="submit"
            className="mt-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition duration-200"
          >
            {selectedUser ? "Update User" : "Sign Up"}
          </button>

        </form>

      </div>
    </div>
  );
};

export default UserForm;