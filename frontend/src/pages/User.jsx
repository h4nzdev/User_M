import React, { useEffect, useState } from "react";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { Sidebar } from "./SideBar";
import axios from "axios";
import UserBox from "../components/User/UserBox";

export const Users = () => {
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
          <h1 className="text-2xl font-bold text-gray-900 mb-6">Users</h1>
        </div>
        <div className="bg-white rounded-xl shadow-sm border">
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {users.length === 0 ? (
                <div className="p-2">No Account Available</div>
              ) : (
                <>
                  {users.map((user) => (
                    <UserBox user={user} getSocialIcon={getSocialIcon} />
                  ))}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
