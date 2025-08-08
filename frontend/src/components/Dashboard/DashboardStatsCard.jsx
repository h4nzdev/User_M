import { Eye, Globe, Users } from "lucide-react";
import React from "react";

const DashboardStatsCard = ({ users, activeUsers }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white rounded-xl p-6 shadow-sm border">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">Total Accounts</p>
            <p className="text-2xl font-bold text-gray-900">{users.length}</p>
          </div>
          <Users className="w-8 h-8 text-blue-500" />
        </div>
      </div>
      <div className="bg-white rounded-xl p-6 shadow-sm border">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">Active Accounts</p>
            <p className="text-2xl font-bold text-gray-900">{activeUsers}</p>
          </div>
          <Eye className="w-8 h-8 text-green-500" />
        </div>
      </div>
      <div className="bg-white rounded-xl p-6 shadow-sm border">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">Platforms</p>
            <p className="text-2xl font-bold text-gray-900">4</p>
          </div>
          <Globe className="w-8 h-8 text-purple-500" />
        </div>
      </div>
    </div>
  );
};

export default DashboardStatsCard;
