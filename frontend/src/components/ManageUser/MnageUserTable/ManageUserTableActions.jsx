import { Edit, Trash2 } from "lucide-react";
import React from "react";

const ManageUserTableActions = () => {
  return (
    <div className="flex space-x-2">
      <div className="text-blue-600 hover:text-blue-900">
        <Edit className="w-4 h-4" />
      </div>
      <div className="text-red-600 hover:text-red-900">
        <Trash2 className="w-4 h-4" />
      </div>
    </div>
  );
};

export default ManageUserTableActions;
