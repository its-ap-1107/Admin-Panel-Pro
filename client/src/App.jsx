import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import AuthRoutes from "./pages/auth";
import UserRoutes from "./pages/users";
import AdminLayout from "./components/AdminLayout";
import HomePage from "./pages/HomePage";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/auth/*" element={<AuthRoutes />} />

      <Route element={<AdminLayout />}>
        <Route path="/*" element={<UserRoutes />} />
      </Route>
    </Routes>
  );
};

export default App;
