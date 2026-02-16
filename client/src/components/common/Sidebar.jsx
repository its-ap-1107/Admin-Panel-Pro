import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
    FiUsers,
    FiBell,
    FiUser,
    FiLogOut,
    FiMenu,
    FiX
} from "react-icons/fi";

const Sidebar = () => {
    const { logout, user } = useAuth();
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(true);

    const isActive = (path) => {
        return location.pathname === path
            ? "bg-white/10 text-white shadow-lg backdrop-blur-lg border-r-4 border-white"
            : "text-white/60 hover:bg-white/5 hover:text-white";
    };

    const toggleSidebar = () => setIsOpen(!isOpen);

    return (
        <div className={`transition-all duration-300 ${isOpen ? "w-72" : "w-20"} bg-linear-to-b from-slate-900 to-slate-800 min-h-screen relative flex flex-col`}>
            {/* Toggle Button */}
            <button
                onClick={toggleSidebar}
                className="absolute -right-3 top-8 bg-white text-slate-900 p-1.5 rounded-full shadow-lg border border-gray-100 z-50 hover:bg-gray-50 transition-colors"
            >
                {isOpen ? <FiX size={18} /> : <FiMenu size={18} />}
            </button>

            {/* Logo Area */}
            <div className={`p-8 border-b border-white/5 mb-6 flex items-center ${!isOpen && "justify-center px-4"}`}>
                <div className="w-10 h-10 rounded-xl bg-linear-to-tr from-purple-500 to-pink-500 shadow-lg flex items-center justify-center shrink-0">
                    <span className="text-white font-bold text-xl">A</span>
                </div>
                {isOpen && (
                    <div className="ml-4 overflow-hidden">
                        <h1 className="text-white font-bold text-xl whitespace-nowrap">AdminPanel</h1>
                        <p className="text-white/40 text-xs">v1.0.0</p>
                    </div>
                )}
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 space-y-3">
                {user?.role === 'admin' && (
                    <>
                        <Link to="/admin/dashboard" className={`flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-200 group ${isActive("/admin/dashboard")}`}>
                            <FiUsers className={`text-xl ${isActive("/admin/dashboard").includes("bg-white") ? "text-pink-400" : "group-hover:text-pink-400"}`} />
                            {isOpen && <span className="font-medium whitespace-nowrap">Users</span>}
                        </Link>

                        <Link to="/admin/notifications" className={`flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-200 group ${isActive("/admin/notifications")}`}>
                            <FiBell className={`text-xl ${isActive("/admin/notifications").includes("bg-white") ? "text-cyan-400" : "group-hover:text-cyan-400"}`} />
                            {isOpen && <span className="font-medium whitespace-nowrap">Notifications</span>}
                        </Link>
                    </>
                )}

                <Link to="/profile" className={`flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-200 group ${isActive("/profile")}`}>
                    <FiUser className={`text-xl ${isActive("/profile").includes("bg-white") ? "text-purple-400" : "group-hover:text-purple-400"}`} />
                    {isOpen && <span className="font-medium whitespace-nowrap">Profile</span>}
                </Link>
            </nav>

            {/* Logout Area */}
            <div className="p-4 mt-auto border-t border-white/5">
                <button
                    onClick={logout}
                    className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-red-300 hover:bg-red-500/10 hover:text-red-200 transition-all duration-200 ${!isOpen && "justify-center"}`}
                >
                    <FiLogOut className="text-xl" />
                    {isOpen && <span className="font-medium whitespace-nowrap">Logout</span>}
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
