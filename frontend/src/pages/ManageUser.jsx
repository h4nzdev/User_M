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

export const ManageUsers = () => {
  const [users, setUsers] = useState([]);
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
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 p-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Manage Users</h1>
          <div className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
            <span>Add Account</span>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border">
          <ManageUserSearch />

          <div className="overflow-x-auto">
            <table className="w-full">
              <ManageUserTableHead />

              <tbody className="bg-white divide-y divide-gray-200">
                {users.length === 0 ? (
                  <div>No accounts available</div>
                ) : (
                  <>
                    {users.map((user) => (
                     <ManageUserTableRow user={user} getSocialIcon={getSocialIcon} />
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
