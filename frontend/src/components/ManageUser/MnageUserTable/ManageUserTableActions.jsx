import axios from "axios";
import { Edit, Trash2 } from "lucide-react";
import React from "react";

const ManageUserTableActions = ({
  id,
  fetchUsers,
  setIsAddModal,
  setIsEdit,
  setID,
}) => {
  const deleteUser = async (id) => {
    try {
      const res = await axios.delete(`http://localhost:3000/delete-user/${id}`);
      alert(res.data.message);
      fetchUsers();
    } catch (error) {
      console.error("Error: ", error);
    }
  };

  const editUser = (id) => {
    setIsAddModal(true);
    setIsEdit(true);
    setID(id);
  };

  return (
    <div className="flex space-x-2">
      <div className="text-blue-600 hover:text-blue-900">
        <Edit className="w-4 h-4" onClick={() => editUser(id)} />
      </div>
      <div className="text-red-600 hover:text-red-900">
        <Trash2 className="w-4 h-4" onClick={() => deleteUser(id)} />
      </div>
    </div>
  );
};

export default ManageUserTableActions;
