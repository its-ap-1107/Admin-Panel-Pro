import React, { useEffect, useState } from "react";
import notificationsApi from "../../api/notificationsApi";
import userApi from "../../api/userApi";

const NotificationsPage = () => {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [successMsg, setSuccessMsg] = useState("");

    const fetchNotifications = async () => {
        try {
            const data = await notificationsApi.getAll();
            setNotifications(data);
        } catch (err) {
            setError("Failed to fetch notifications.");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchNotifications();
    }, []);

    const handleApprove = async (userId, notificationId) => {
        try {
            // Approve both the user and the notification
            await Promise.all([
                userApi.approveUser(userId),
                notificationsApi.approve(notificationId)
            ]);

            setSuccessMsg("User approved successfully!");

            // Refresh data to reflect change
            fetchNotifications();

            setTimeout(() => setSuccessMsg(""), 3000);
        } catch (err) {
            console.error(err);
            setError("Failed to approve user.");
        }
    };

    const handleReject = async (userId) => {
        if (!window.confirm("Are you sure you want to reject this user? This will remove the account.")) return;
        try {
            await userApi.deleteUser(userId);
            setSuccessMsg("User rejected and removed.");

            // Refresh data
            fetchNotifications();

            setTimeout(() => setSuccessMsg(""), 3000);
        } catch (err) {
            console.error(err);
            setError("Failed to reject user.");
        }
    };

    if (loading) return <div className="text-center p-10 text-gray-600">Loading notifications...</div>;

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-2xl font-bold text-gray-800 mb-6">
                Notifications
            </h1>

            {error && (
                <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded-r">
                    {error}
                </div>
            )}

            {successMsg && (
                <div className="bg-green-50 border-l-4 border-green-500 text-green-700 p-4 mb-6 rounded-r">
                    {successMsg}
                </div>
            )}

            {/* Pending Requests Section */}
            <div className="mb-10">
                <h2 className="text-xl font-semibold text-gray-700 mb-4 flex items-center gap-2">
                    Pending Requests
                    <span className="bg-yellow-100 text-yellow-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                        {notifications.filter(n => !n.isApproved).length}
                    </span>
                </h2>
                {notifications.filter(n => !n.isApproved).length === 0 ? (
                    <div className="text-center p-8 bg-white rounded-lg shadow-sm border border-gray-200">
                        <p className="text-gray-500">No pending requests.</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {notifications.filter(n => !n.isApproved).map((notif) => (
                            <div key={notif.id} className="bg-white rounded-lg shadow-sm border-l-4 border-l-yellow-400 border-gray-200 p-6 flex flex-col md:flex-row justify-between items-center gap-4 transition-all">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="px-2 py-0.5 text-xs font-bold uppercase rounded bg-yellow-100 text-yellow-700">
                                            Pending
                                        </span>

                                    </div>
                                    <h3 className="text-lg font-medium text-gray-800">
                                        {notif.message}
                                    </h3>
                                </div>

                                {notif.User && (
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => handleApprove(notif.User.id, notif.id)}
                                            className="px-4 py-2 bg-green-600 text-white font-medium rounded-lg shadow-sm hover:bg-green-700 transition-colors"
                                        >
                                            Approve
                                        </button>
                                        <button
                                            onClick={() => handleReject(notif.User.id)}
                                            className="px-4 py-2 bg-red-600 text-white font-medium rounded-lg shadow-sm hover:bg-red-700 transition-colors"
                                        >
                                            Reject
                                        </button>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Approved History Section */}
            <div>
                <h2 className="text-xl font-semibold text-gray-700 mb-4 flex items-center gap-2">
                    Approved History
                    <span className="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                        {notifications.filter(n => n.isApproved).length}
                    </span>
                </h2>
                {notifications.filter(n => n.isApproved).length === 0 ? (
                    <div className="text-center p-8 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                        <p className="text-gray-500">No approved history yet.</p>
                    </div>
                ) : (
                    <div className="space-y-4 opacity-75">
                        {notifications.filter(n => n.isApproved).map((notif) => (
                            <div key={notif.id} className="bg-gray-50 rounded-lg border border-gray-200 p-4 flex flex-col md:flex-row justify-between items-center gap-4">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="px-2 py-0.5 text-xs font-bold uppercase rounded bg-green-100 text-green-700">
                                            Approved
                                        </span>

                                    </div>
                                    <h3 className="text-md text-gray-600">
                                        {notif.message}
                                    </h3>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default NotificationsPage;
