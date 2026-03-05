// src/components/UserForm.jsx

import React, { useState, useEffect } from "react";

const UserForm = ({ selectedUser, onSubmit }) => {
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });

  // 🔹 Pre-fill when editing
  useEffect(() => {
    if (selectedUser) {
      setData({
        name: selectedUser.name || "",
        email: selectedUser.email || "",
        password:""
      });
    } else {
      setData({
        name: "",
        email: "",
        password: "",
      });
    }
  }, [selectedUser]);

  const handleChange = (event) => {
    setData((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
      if (selectedUser) {
    delete data.password;   // 🔥 remove completely
  }
    onSubmit(data); // 🔥 Calls Dashboard function
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-md">
      <h2 className="text-xl font-bold mb-6 text-gray-800">
        {selectedUser ? "Edit User" : "Create User"}
      </h2>

      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          value={data.name}
          onChange={handleChange}
          placeholder="Name"
          className="border border-gray-300 rounded-lg px-4 py-2"
          required
        />

        <input
          type="email"
          name="email"
          value={data.email}
          onChange={handleChange}
          placeholder="Email"
          className="border border-gray-300 rounded-lg px-4 py-2"
          required
        />

        {!selectedUser && (
          <input
            type="password"
            name="password"
            value={data.password}
            onChange={handleChange}
            placeholder="Password"
            className="border border-gray-300 rounded-lg px-4 py-2"
            required
          />
        )}

        <button className="bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg">
          {selectedUser ? "Update User" : "Create User"}
        </button>
      </form>
    </div>
  );
};

export default UserForm;