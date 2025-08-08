import { Link } from "lucide-react";
import React from "react";
import ManageUserTableActions from "./ManageUserTableActions";

const ManageUserTableRow = ({
  user,
  getSocialIcon,
  setIsAddModal,
  fetchUsers,
  setIsEdit,
  setID,
}) => {
  return (
    <tr className="hover:bg-gray-50">
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center space-x-3">
          {getSocialIcon(user?.social)}
          <div>
            <div className="text-sm font-medium text-gray-900">
              {user?.name}
            </div>
            <div className="text-sm text-gray-500">{user?.username}</div>
            <div className="text-sm text-gray-500">{user?.social}</div>
          </div>
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="text-sm text-gray-900">{user.email}</div>
        <div className="text-sm text-blue-600 hover:underline flex items-center space-x-1">
          <Link className="w-3 h-3" />
          <span>Profile</span>
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
        {user.address}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
        12.5K
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span
          className={`px-2 py-1 rounded-full text-xs ${
            user.status.toLowerCase() == "active"
              ? "bg-green-100"
              : "bg-red-100"
          } text-green-800 capitalize`}
        >
          {user.status}
        </span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
        <ManageUserTableActions
          id={user.id}
          fetchUsers={fetchUsers}
          setIsEdit={setIsEdit}
          setIsAddModal={setIsAddModal}
          setID={setID}
        />
      </td>
    </tr>
  );
};

export default ManageUserTableRow;
