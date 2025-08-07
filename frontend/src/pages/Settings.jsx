import React from "react";
import { Sidebar } from "./SideBar";
import AccountSettings from "../components/Settings/AccountSettings";
import SettingsPreference from "../components/Settings/SettingsPreference";
import SettingsDataMangement from "../components/Settings/SettingsDataMangement";
import SecuritySettings from "../components/Settings/SecuritySettings";

export const Settings = () => {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 p-6">
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Account settings */}
          <AccountSettings />
          {/* Account preferences settings */}
          <SettingsPreference />
          {/* Data management settings */}
          <SettingsDataMangement />
          {/* Security settings */}
          <SecuritySettings />
        </div>
      </div>
    </div>
  );
};
