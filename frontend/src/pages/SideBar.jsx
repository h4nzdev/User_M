import React from "react";
import { Users, Settings, LogOut, BarChart3, Edit } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export const Sidebar = () => {
  const location = useLocation();
  const active = "bg-blue-50 text-blue-600 border border-blue-200";
  return (
    <div className="w-64 bg-white shadow-lg">
      <div className="p-6 border-b">
        <h1 className="text-xl font-bold text-gray-900">Social Manager</h1>
        <p className="text-sm text-gray-500">Account Management</p>
      </div>
      <nav className="p-4">
        <div className="space-y-2">
          <Link to="/">
            <div
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg ${
                location.pathname === "/" ? active : ""
              }`}
            >
              <BarChart3 className="w-5 h-5" />
              <span className="font-medium">Dashboard</span>
            </div>
          </Link>
          <Link to="/user">
            <div
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg ${
                location.pathname === "/user" ? active : ""
              }`}
            >
              <Users className="w-5 h-5" />
              <span className="font-medium">Users</span>
            </div>
          </Link>
          <Link to="/manage-user">
            <div
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg ${
                location.pathname === "/manage-user" ? active : ""
              }`}
            >
              <Edit className="w-5 h-5" />
              <span className="font-medium">Manage Users</span>
            </div>
          </Link>
          <Link to="/settings">
            <div
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg ${
                location.pathname === "/settings" ? active : ""
              }`}
            >
              <Settings className="w-5 h-5" />
              <span className="font-medium">Settings</span>
            </div>
          </Link>
        </div>
        <div className="mt-8 pt-4 border-t">
          <div className="w-full flex items-center space-x-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg">
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Logout</span>
          </div>
        </div>
      </nav>
    </div>
  );
};
