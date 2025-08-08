import React, { useEffect, useState } from "react";
import {
  Search,
  Facebook,
  Instagram,
  Link,
  Edit,
  Trash2,
  Twitter,
  Youtube,
} from "lucide-react";
import { Sidebar } from "./SideBar";
import axios from "axios";
import ManageUserSearch from "../components/ManageUser/ManageUserSearch";
import ManageUserTableHead from "../components/ManageUser/MnageUserTable/ManageUserTableHead";
import ManageUserTableRow from "../components/ManageUser/MnageUserTable/ManageUserTableRow";
import AddUserModal from "../components/AddUserModal/AddUserModal";

export const ManageUsers = () => {
  const [isAddModal, setIsAddModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [users, setUsers] = useState([]);
  const [id, setID] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:3000/users/");
      setUsers(res.data);
    } catch (error) {
      console.error("Error: ", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  console.log(users);
  function getSocialIcon(platform) {
    if (!platform) return null;
    switch (platform.toLowerCase()) {
      case "facebook":
        return <Facebook className="w-5 h-5 text-blue-600" />;
      case "instagram":
        return <Instagram className="w-5 h-5 text-pink-500" />;
      case "twitter":
        return <Twitter className="w-5 h-5 text-blue-400" />;
      case "youtube":
        return <Youtube className="w-5 h-5 text-red-600" />;
      default:
        return null;
    }
  }
  return (
    <div className="flex w-full min-h-screen relative">
      {isAddModal && (
        <AddUserModal
          setIsAddModal={setIsAddModal}
          isAddModal={isAddModal}
          fetchUsers={fetchUsers}
          isEdit={isEdit}
          setIsEdit={setIsEdit}
          id={id}
          users={users}
        />
      )}
      <Sidebar />
      <div className="flex-1 p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Manage Users</h1>
          <button
            onClick={() => setIsAddModal(!isAddModal)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2 cursor-pointer"
          >
            Add Account
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-black/50 shadow-xl">
          <ManageUserSearch setSearchTerm={setSearchTerm} />

          <div className="overflow-x-auto">
            <table className="w-full">
              <ManageUserTableHead />

              <tbody className="divide-y divide-gray-200">
                {!users || users.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="p-6">
                      No accounts available
                    </td>
                  </tr>
                ) : (
                  <>
                    {users
                      .filter((user) =>
                        user.name
                          .toLowerCase()
                          .includes(searchTerm.toLowerCase())
                      )
                      .map((user) => (
                        <ManageUserTableRow
                          key={user.id || user._id}
                          user={user}
                          getSocialIcon={getSocialIcon}
                          fetchUsers={fetchUsers}
                          setIsAddModal={setIsAddModal}
                          setIsEdit={setIsEdit}
                          setID={setID}
                        />
                      ))}
                  </>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
