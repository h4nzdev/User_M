import React, { useEffect } from "react";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { Sidebar } from "./SideBar";
import axios from "axios";
import { useState } from "react";
import DashboardStatsCard from "../components/Dashboard/DashboardStatsCard";
import DashboardRecentAccount from "../components/Dashboard/DashboardRecentAccount";

export const Dashboard = () => {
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

  const activeUsers = users.filter(
    (u) => u.status.toLowerCase() == "active"
  ).length;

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

  console.log(users);
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 p-6 flex flex-col gap-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        </div>

        {/* Stats Cards */}
        <DashboardStatsCard users={users} activeUsers={activeUsers} />

        {/* Recent Accounts */}
        <div className="bg-white rounded-xl shadow-sm border">
          <div className="p-6 border-b">
            <h2 className="text-lg font-semibold">Recent Accounts</h2>
          </div>
          <div className="p-6">
            <DashboardRecentAccount
              users={users}
              getSocialIcon={getSocialIcon}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
