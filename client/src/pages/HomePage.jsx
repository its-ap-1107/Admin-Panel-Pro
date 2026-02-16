import React from "react";
import { Link } from "react-router-dom";
import { FiLayout, FiLogIn, FiUserPlus } from "react-icons/fi";

const HomePage = () => {
    return (
        <div className="min-h-screen bg-white flex flex-col justify-center items-center p-4">
            <div className="max-w-md w-full text-center space-y-8">

                {/* Icon/Logo Placeholder */}
                <div className="mx-auto w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                    <FiLayout size={32} />
                </div>

                <h1 className="text-4xl font-bold text-gray-900 tracking-tight">
                    User Management
                </h1>

                <p className="text-lg text-gray-500 max-w-sm mx-auto">
                    A simple, secure, and efficient way to manage your users and permissions.
                </p>

                <div className="space-y-4 pt-4">
                    <Link
                        to="/auth/login"
                        className="block w-full py-3.5 px-6 text-center text-white bg-blue-600 hover:bg-blue-700 rounded-xl font-semibold shadow-md transition-all duration-200 transform hover:-translate-y-0.5"
                    >
                        <div className="flex items-center justify-center gap-2">
                            <FiLogIn /> Sign In
                        </div>
                    </Link>

                    <Link
                        to="/auth/register"
                        className="block w-full py-3.5 px-6 text-center text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-xl font-semibold border border-blue-200 transition-all duration-200"
                    >
                        <div className="flex items-center justify-center gap-2">
                            <FiUserPlus /> Create Account
                        </div>
                    </Link>
                </div>

                <footer className="pt-12 text-sm text-gray-400">
                    &copy; {new Date().getFullYear()} AdminPanel. All rights reserved.
                </footer>
            </div>
        </div>
    );
};

export default HomePage;
