import React from "react";

const SecuritySettings = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm border p-6">
      <h2 className="text-lg font-semibold mb-4">Security</h2>
      <div className="space-y-3">
        <div className="w-full text-left px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
          Change Password
        </div>
        <div className="w-full text-left px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
          Two-Factor Authentication
        </div>
        <div className="w-full text-left px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
          Login History
        </div>
      </div>
    </div>
  );
};

export default SecuritySettings;
