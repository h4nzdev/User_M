import { Mail, MapPin, User } from "lucide-react";
import React from "react";

const UserBox = ({ user, getSocialIcon }) => {
  return (
    <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex items-center space-x-3 mb-3">
        {getSocialIcon(user.social)}
        <span className="font-medium">{user.social}</span>
      </div>
      <div className="space-y-2 text-sm">
        <div className="flex items-center space-x-2">
          <User className="w-4 h-4 text-gray-400" />
          <span>{user.name}</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-gray-400">@</span>
          <span>{user.username}</span>
        </div>
        <div className="flex items-center space-x-2">
          <Mail className="w-4 h-4 text-gray-400" />
          <span className="truncate">{user.email}</span>
        </div>
        <div className="flex items-center space-x-2">
          <MapPin className="w-4 h-4 text-gray-400" />
          <span className="truncate">{user.address}</span>
        </div>
      </div>
      <div className="mt-3 pt-3 border-t flex justify-between items-center">
        <span className="text-sm font-medium">12.5K</span>
        <span
          className={`px-2 py-1 rounded-full text-xs ${
            user.status.toLowerCase() == "active"
              ? "bg-green-100"
              : "bg-red-100"
          } text-green-800 capitalize`}
        >
          {user.status}
        </span>
      </div>
    </div>
  );
};

export default UserBox;
