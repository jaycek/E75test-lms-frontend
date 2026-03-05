// src/pages/UserDashboard.jsx

import React, { useEffect, useState } from "react";
import { getUsers, createUser, updateUser, deleteUser } from "../services/userapi";
import UserForm from "../components/UserForm";
import Users from "../pages/Users";

const UserDashboard = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);

  // 🔹 Fetch users
  const fetchUsers = async () => {
    try {
      const data = await getUsers();
      setUsers(data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // 🔹 Create OR Update
  const handleCreateOrUpdate = async (formData) => {
    try {
      if (selectedUser) {
        await updateUser(selectedUser._id, formData);
        setSelectedUser(null);
      } else {
        await createUser(formData);
      }

      fetchUsers();
    } catch (error) {
      console.log(error);
    }
  };

  // 🔹 Delete
const handleDelete = async (id) => {

  const confirmDelete = window.confirm(
    "Are you sure you want to delete this user?"
  );

  if (!confirmDelete) return; // ❌ stop if cancelled

  try {
    await deleteUser(id);
    fetchUsers();
  } catch (error) {
    console.log(error);
  }
};

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        User Management Dashboard
      </h1>

      <div className="grid grid-cols-2 gap-8">
        <UserForm
          selectedUser={selectedUser}
          onSubmit={handleCreateOrUpdate}
        />

        <Users
          users={users}
          onEdit={setSelectedUser}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
};

export default UserDashboard;