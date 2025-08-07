import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Dashboard } from "./pages/Dashboard";
import { ManageUsers } from "./pages/ManageUser";
import { Settings } from "./pages/Settings";
import { Users } from "./pages/User";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/manage-user" element={<ManageUsers />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/user" element={<Users />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
