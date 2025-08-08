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
  const [status, setStatus] = useState(null);
  const [userName, setUserName] = useState("");
  const [address, setAddress] = useState("");

  const findUser = users.find((u) => u.id === id);

  const handleAddUser = async (e) => {
    e.preventDefault();
    const newPost = {
      name: name,
      email: email,
      social: social,
      link: link,
      status: status,
      username: userName,
      address: address,
    };

    try {
      const res = await axios.post("http://localhost:3000/add-user/", newPost);
      console.log(res.data.message);
      setName("");
      setEmail("");
      setSocial("");
      setLink("");
      setStatus("");
      setUserName("");
      setAddress("");
      setIsAddModal(false);
      fetchUsers();
      alert(res.data.message);
    } catch (error) {
      console.error("Error: ", error);
    }
  };

  const handleUpdateUser = (e) => {
    e.preventDefault();
    alert("Udpate will be implement soon")
  };

  return (
    <div className="absolute flex items-center justify-center bg-black/50 inset-0 z-100">
      <div className="w-120 bg-white min-h-20 rounded border border-gray-500/50 p-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl mb-4">{isEdit ? "Edit User" : "Add User"}</h2>
          <X />
        </div>
        <form
          onSubmit={isEdit ? handleUpdateUser : handleAddUser}
          className="flex flex-col gap-5"
        >
          {/* Name and Email */}
          <div className="flex items-center justify-center gap-2">
            <div className="flex flex-col gap-2">
              <label className="font-semibold">Name</label>
              <input
                className="border border-gray-500/50 rounded-lg p-2"
                type="text"
                name="name"
                value={isEdit ? findUser.name : name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-semibold">Email</label>
              <input
                className="border border-gray-500/50 rounded-lg p-2"
                type="text"
                name="name"
                value={isEdit ? findUser.email : email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          {/* Social and Link */}
          <div className="flex items-center justify-center gap-2">
            <div className="flex flex-col gap-2 flex-1">
              <label className="font-semibold">Select Status</label>
              <select
                className="border border-gray-500/50 rounded-lg p-2"
                value={isEdit ? findUser.social : social}
                onChange={(e) => setSocial(e.target.value)}
              >
                <option value="facebook">Facebook</option>
                <option value="instagram">Instagram</option>
                <option value="twitter">Twitter</option>
                <option value="youtube">Youtube</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-semibold">Link</label>
              <input
                className="border border-gray-500/50 rounded-lg p-2"
                type="text"
                name="name"
                value={isEdit ? findUser.link : link}
                onChange={(e) => setLink(e.target.value)}
              />
            </div>
          </div>

          {/* Status */}
          <div className="flex flex-col gap-2">
            <label className="font-semibold">Status</label>
            <select
              className="border border-gray-500/50 rounded-lg p-2"
              value={isEdit ? findUser.status : status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option selected disabled>
                Select Status
              </option>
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
              name="name"
              value={isEdit ? findUser.username : userName}
              onChange={(e) => setUserName(e.target.value)}
            />
          </div>
          {/* Address */}
          <div className="flex flex-col gap-2">
            <label className="font-semibold">Address</label>
            <input
              className="border border-gray-500/50 rounded-lg p-2"
              type="text"
              name="name"
              value={isEdit ? findUser.address : address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-6">
            <button
              type="submit"
              className="p-2 rounded bg-slate-600 text-white cursor-pointer"
            >
              {isEdit ? "Update User" : "Add User"}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsAddModal(false);
                setIsEdit(false);
              }}
              className="p-2 rounded bg-red-600 text-white cursor-pointer"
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
