import { Search } from "lucide-react";
import React from "react";

const ManageUserSearch = ({ setSearchTerm }) => {
  return (
    <div className="p-6 border-b">
      <div className="relative">
        <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search accounts..."
          onChange={(e) => setSearchTerm(e.target.value)} // sends text up to parent
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>
    </div>
  );
};

export default ManageUserSearch;
