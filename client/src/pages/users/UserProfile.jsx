import React, { useEffect, useState } from "react";
import userApi from "../../api/userApi";
import { FiUser, FiMail, FiAward, FiCheckCircle } from "react-icons/fi";

const UserProfile = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const data = await userApi.getProfile();
                setUser(data);
            } catch (error) {
                console.error("Failed to fetch profile", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    if (loading) return <div className="p-8 text-gray-600">Loading profile...</div>;
    if (!user) return <div className="p-8 text-red-500">Failed to load profile.</div>;

    return (
        <div className="max-w-4xl mx-auto">
            <div className="relative overflow-hidden bg-white rounded-lg shadow-md border border-gray-200">
                {/* Header Background */}
                <div className="h-32 bg-blue-600"></div>

                <div className="px-8 pb-8">
                    {/* Avatar */}
                    <div className="relative -mt-12 mb-6">
                        <div className="w-24 h-24 rounded-full bg-white p-1 shadow-md inline-block">
                            <div className="w-full h-full rounded-full bg-gray-100 flex items-center justify-center text-3xl font-bold text-blue-600 border border-gray-200">
                                {user.name.charAt(0).toUpperCase()}
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-800">{user.name}</h1>
                            <p className="text-gray-500 font-medium">{user.role.toUpperCase()}</p>
                        </div>
                        <span className="px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-semibold flex items-center gap-2 border border-green-200">
                            <FiCheckCircle /> Active Account
                        </span>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="p-6 bg-gray-50 rounded-lg border border-gray-200">
                            <div className="flex items-center gap-4 mb-3">
                                <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
                                    <FiMail size={20} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 font-medium">Email Address</p>
                                    <p className="text-lg font-semibold text-gray-800">{user.email}</p>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 bg-gray-50 rounded-lg border border-gray-200">
                            <div className="flex items-center gap-4 mb-3">
                                <div className="p-3 bg-purple-100 text-purple-600 rounded-lg">
                                    <FiAward size={20} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 font-medium">Role</p>
                                    <p className="text-lg font-semibold text-gray-800 capitalize">{user.role}</p>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 bg-gray-50 rounded-lg border border-gray-200">
                            <div className="flex items-center gap-4 mb-3">
                                <div className="p-3 bg-pink-100 text-pink-600 rounded-lg">
                                    <FiUser size={20} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 font-medium">User ID</p>
                                    <p className="text-lg font-semibold text-gray-800">#{user.id}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserProfile;
