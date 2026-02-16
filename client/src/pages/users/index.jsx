import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import AdminDashboard from "./AdminDashboard";
import UserProfile from "./UserProfile";
import EditUserPage from "./EditUserPage";
import NotificationsPage from "./NotificationsPage";
import ProtectedRoute from "../../components/common/ProtectedRoute";

const UserRoutes = () => {
    return (
        <Routes>

            <Route element={<ProtectedRoute allowedRoles={['admin', 'developer', 'manager', 'tester', 'analyst', 'devops', 'hr']} />}>
                <Route path="profile" element={<UserProfile />} />
            </Route>

            <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
                <Route path="admin/dashboard" element={<AdminDashboard />} />
                <Route path="admin/users/:id/edit" element={<EditUserPage />} />
                <Route path="admin/notifications" element={<NotificationsPage />} />
            </Route>
        </Routes>
    );
};

export default UserRoutes;
