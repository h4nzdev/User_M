import axios from "axios";
import { X } from "lucide-react";
import React, { useEffect, useState } from "react";

const AddUserModal = ({
  setIsAddModal,
  fetchUsers,
  setIsEdit,
  isEdit,
  id,
  users,
}) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [social, setSocial] = useState("");
  const [link, setLink] = useState("");
  const [status, setStatus] = useState("");
  const [userName, setUserName] = useState("");
  const [address, setAddress] = useState("");

  // Find the user when in edit mode
  const findUser = users.find((u) => u.id === id);

  // Populate form when editing
  useEffect(() => {
    if (isEdit && findUser) {
      setName(findUser.name || "");
      setEmail(findUser.email || "");
      setSocial(findUser.social || "");
      setLink(findUser.link || "");
      setStatus(findUser.status || "");
      setUserName(findUser.username || "");
      setAddress(findUser.address || "");
    }
  }, [isEdit, findUser]);

  const resetForm = () => {
    setName("");
    setEmail("");
    setSocial("");
    setLink("");
    setStatus("");
    setUserName("");
    setAddress("");
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    const newUser = {
      name,
      email,
      social,
      link,
      status,
      username: userName,
      address,
    };

    try {
      const res = await axios.post("http://localhost:3000/add-user", newUser);
      alert(res.data.message);
      resetForm();
      setIsAddModal(false);
      fetchUsers();
    } catch (error) {
      console.error("Error adding user:", error);
    }
  };

  const handleUpdateUser = async (e) => {
    e.preventDefault();
    const updatedUser = {
      name,
      email,
      social,
      link,
      status,
      username: userName,
      address,
    };

    try {
      const res = await axios.put(
        `http://localhost:3000/update-user/${id}`,
        updatedUser
      );
      alert(res.data.message);
      resetForm();
      setIsAddModal(false);
      setIsEdit(false);
      fetchUsers();
    } catch (error) {
      console.error("Error updating user:", error);
    }
  };

  return (
    <div className="absolute flex items-center justify-center bg-black/50 inset-0 z-100">
      <div className="w-120 bg-white min-h-20 rounded border border-gray-500/50 p-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl mb-4">{isEdit ? "Edit User" : "Add User"}</h2>
          <X
            onClick={() => {
              setIsAddModal(false);
              setIsEdit(false);
            }}
            className="cursor-pointer"
          />
        </div>

        <form
          onSubmit={isEdit ? handleUpdateUser : handleAddUser}
          className="flex flex-col gap-5"
        >
          {/* Name and Email */}
          <div className="flex gap-2">
            <div className="flex flex-col gap-2 flex-1">
              <label className="font-semibold">Name</label>
              <input
                className="border border-gray-500/50 rounded-lg p-2"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="flex flex-col gap-2 flex-1">
              <label className="font-semibold">Email</label>
              <input
                className="border border-gray-500/50 rounded-lg p-2"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          {/* Social and Link */}
          <div className="flex gap-2">
            <div className="flex flex-col gap-2 flex-1">
              <label className="font-semibold">Social</label>
              <select
                className="border border-gray-500/50 rounded-lg p-2"
                value={social}
                onChange={(e) => setSocial(e.target.value)}
              >
                <option value="">Select</option>
                <option value="facebook">Facebook</option>
                <option value="instagram">Instagram</option>
                <option value="twitter">Twitter</option>
                <option value="youtube">Youtube</option>
              </select>
            </div>

            <div className="flex flex-col gap-2 flex-1">
              <label className="font-semibold">Link</label>
              <input
                className="border border-gray-500/50 rounded-lg p-2"
                type="text"
                value={link}
                onChange={(e) => setLink(e.target.value)}
              />
            </div>
          </div>

          {/* Status */}
          <div className="flex flex-col gap-2">
            <label className="font-semibold">Status</label>
            <select
              className="border border-gray-500/50 rounded-lg p-2"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="">Select Status</option>
              <option value="active">Active</option>
              <option value="unactive">Unactive</option>
            </select>
          </div>

          {/* Username */}
          <div className="flex flex-col gap-2">
            <label className="font-semibold">Username</label>
            <input
              className="border border-gray-500/50 rounded-lg p-2"
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
            />
          </div>

          {/* Address */}
          <div className="flex flex-col gap-2">
            <label className="font-semibold">Address</label>
            <input
              className="border border-gray-500/50 rounded-lg p-2"
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-6">
            <button
              type="submit"
              className="p-2 rounded bg-slate-600 text-white"
            >
              {isEdit ? "Update User" : "Add User"}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsAddModal(false);
                setIsEdit(false);
              }}
              className="p-2 rounded bg-red-600 text-white"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddUserModal;
