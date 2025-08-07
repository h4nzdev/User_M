import React from "react";

const SettingsDataMangement = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm border p-6">
      <h2 className="text-lg font-semibold mb-4">Data Management</h2>
      <div className="space-y-3">
        <div className="w-full text-left px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
          Export Data
        </div>
        <div className="w-full text-left px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
          Import Data
        </div>
        <div className="w-full text-left px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors">
          Clear All Data
        </div>
      </div>
    </div>
  );
};

export default SettingsDataMangement;
