import React, { useEffect, useState } from "react";
import api from "./api/axios";
import Navbar from "../components/navbar";

function Admin() {
    const [users, setUsers] = useState([]);
    const [selectedUserTodos, setSelectedUserTodos] = useState([]);
    const [selectedUserName, setSelectedUserName] = useState("");

    const fetchUsers = async () => {
        try {
            const res = await api.get("/admin/users");
            setUsers(res.data.data);
        } catch (err) {
            console.error(err.response?.data || err.message);
            alert("Error fetching users");
        }
    };

    const fetchUserTodos = async (userId, userName) => {
        try {
            const res = await api.get(`/admin/user-todos/${userId}`);
            setSelectedUserTodos(res.data.data);
            setSelectedUserName(userName);
        } catch (err) {
            console.error(err.response?.data || err.message);
            alert("Error fetching user's tasks");
        }
    };

    const toggleBlock = async (userId) => {
        try {
            const res = await api.patch(`/admin/block-user/${userId}`);
            setUsers(users.map(u => u._id === userId ? res.data.data : u));
        } catch (err) {
            console.error(err.response?.data || err.message);
            alert("Error updating user status");
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    return (
        <div className="min-h-screen w-full bg-gradient-to-br from-teal-900 via-orange-200 to-orange-400 bg-fixed flex items-center justify-center py-24"
        >
            <div className="bg-gradient-to-br from-teal-900 via-orange-200 backdrop-blur-md rounded-2xl  border border-white/90  shadow-2xl p-8 w-[800px]">
                <h1 className="text-3xl font-bold mb-4">Admin Dashboard</h1>

                <table className="table-auto flex-items-center border border-gray-300 mb-8 px-4 py-2 bg-teal-900 rounded text-white font-semibold hover:opacity-90">
                    <thead>
                        <tr>
                            <th className="px-4 py-2 border">Name</th>
                            <th className="px-4 py-2 border">Email</th>
                            <th className="px-4 py-2 border">Role</th>
                            <th className="px-4 py-2 border">Blocked</th>
                            <th className="px-4 py-2 border">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => (
                            <tr key={user._id}>
                                <td className="border px-4 py-2">{user.name}</td>
                                <td className="border px-4 py-2">{user.email}</td>
                                <td className="border px-4 py-2">{user.role}</td>
                                <td className="border px-4 py-2">{user.blocked ? "Yes" : "No"}</td>
                                <td className="border px-4 py-2 space-x-2">
                                    <button
                                        className="bg-orange-300 text-white px-2 py-1 rounded"
                                        onClick={() => fetchUserTodos(user._id, user.name)}
                                    >
                                        View Tasks
                                    </button>
                                    <br /><br />
                                    <button
                                        className={`px-2 py-1 rounded ${user.blocked ? "bg-green-500" : "bg-red-500"} text-white`}
                                        onClick={() => toggleBlock(user._id)}
                                    >
                                        {user.blocked ? "Unblock" : "Block"}
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {selectedUserTodos.length > 0 && (
                    <div>
                        <h2 className="text-2xl font-semibold mb-2">{selectedUserName}'s Tasks</h2>
                        <ul className="space-y-2">
                            {selectedUserTodos.map(t => (
                                <li key={t._id} className="border p-2 rounded">
                                    <p><strong>Title:</strong> {t.title}</p>
                                    <p><strong>Category:</strong> {t.category}</p>
                                    <p><strong>Priority:</strong> {t.priority}</p>
                                    <p><strong>Completed:</strong> {t.completed ? "Yes" : "No"}</p>
                                    <p><strong>Date:</strong> {t.date ? new Date(t.date).toLocaleDateString() : "N/A"}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Admin;
