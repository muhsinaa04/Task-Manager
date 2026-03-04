import React, { useEffect, useState } from "react";
import api from "./api/axios";

export default function Profile() {
    const [data, setData] = useState(null);
    const [edit, setEdit] = useState(false);
    const [passwords, setPasswords] = useState({ oldPassword: "", newPassword: "" });
    const [points, setPoints] = useState(0);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await api.get("/profile");

                setData(res.data);
                setPoints(res.data.user.points || 0);

                localStorage.setItem("user", JSON.stringify(res.data.user));

            } catch (error) {
                console.error("Error fetching profile:", error);
            }
        };

        fetchProfile();
    }, []);

    if (!data)
        return (

            <div className="min-h-screen flex items-center justify-center bg-gray-100">
                <h2 className="text-xl font-semibold animate-pulse">Loading profile...</h2>
            </div>
        );

    const { user, stats } = data;


    const updateProfile = async () => {
        await api.put("/profile/update", user);
        alert("Profile Updated");
        setEdit(false);
    };

    const changePassword = async () => {
        await api.put("/profile/password", passwords);
        alert("Password Changed");
    };



    return (
        <div className="min-h-screen w-full bg-gradient-to-br from-teal-900 via-orange-200 to-orange-400 bg-fixed flex items-start justify-center py-24"
        >

            <div className="bg-gradient-to-br from-teal-900 via-orange-200 backdrop-blur-md rounded-2xl border border-white/90 shadow-2xl p-8 w-[800px] text-black">

                <div className="flex items-center gap-6 mb-6">

                    <div className="p-[4px] rounded-full bg-gradient-to-br from-teal-900 via-orange-200 shadow-lg">
                        <img
                            src={user.avatar}
                            alt="avatar"
                            className="w-28 h-28 rounded-full object-cover"
                        />
                    </div>

                    <div className="flex-1">
                        {edit ? (
                            <div className="space-y-3">
                                <input
                                    className="w-full border border-gray-800 rounded px-4 py-2 bg-transparent focus:ring-2 focus:ring-teal-900"
                                    value={user.name}
                                    onChange={e => setData({ ...data, user: { ...user, name: e.target.value } })}
                                />
                                <input
                                    className="w-full border border-gray-800 rounded px-4 py-2 bg-transparent focus:ring-2 focus:ring-teal-900"
                                    value={user.email}
                                    onChange={e => setData({ ...data, user: { ...user, email: e.target.value } })}
                                />

                                <button
                                    onClick={updateProfile}
                                    className="px-4 py-2 bg-teal-900 text-white rounded font-semibold hover:opacity-90"
                                >
                                    Save Changes
                                </button>
                            </div>
                        ) : (
                            <>
                                <h1 className="text-3xl font-bold">{user.name}</h1>
                                <p className="opacity-80">{user.email}</p>

                                <button
                                    onClick={() => setEdit(true)}
                                    className="mt-2 px-4 py-2 bg-teal-900 text-white rounded font-semibold hover:opacity-90"
                                >
                                    Edit Profile
                                </button>
                            </>
                        )}
                    </div>
                </div>

                <h2 className="text-2xl font-bold mb-4">Task Statistics</h2>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    <StatCard title="Total" value={stats.total} />
                    <StatCard title="Completed" value={stats.completed} />
                    <StatCard title="Pending" value={stats.pending} />
                    <StatCard title="Overdue" value={stats.overdue} />
                </div>

                <h2 className="text-2xl font-bold mb-3">Change Password</h2>

                <div className="space-y-3">
                    <input
                        type="password"
                        placeholder="Old Password"
                        className="w-full border border-gray-800 rounded px-4 py-2 bg-transparent focus:ring-2 focus:ring-teal-900 placeholder-gray-700"
                        onChange={e => setPasswords({ ...passwords, oldPassword: e.target.value })}
                    />

                    <input
                        type="password"
                        placeholder="New Password"
                        className="w-full border border-gray-800 rounded px-4 py-2 bg-transparent focus:ring-2 focus:ring-teal-900 placeholder-gray-700"
                        onChange={e => setPasswords({ ...passwords, newPassword: e.target.value })}
                    />

                    <button
                        onClick={changePassword}
                        className="px-4 py-2 bg-teal-900 text-white rounded font-semibold hover:opacity-90"
                    >
                        Update Password
                    </button>
                </div>
            </div>
        </div>
    );

}

function StatCard({ title, value }) {
    return (
        <div className="bg-gray-50/80 border border-gray-200 rounded-lg px-4 py-3 shadow-md text-center">
            <p className="font-semibold">{title}</p>
            <p className="text-2xl font-bold">{value}</p>
        </div>
    );
}

