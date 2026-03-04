import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "./api/axios";

function ResetPassword() {

    const { token } = useParams();
    const navigate = useNavigate();
    const [password, setPassword] = useState("");

    const handleReset = async () => {
        try {
            await api.post(`/profile/reset-password/${token}`, {
                newPassword: password
            });

            alert("Password reset successful");
            navigate("/login");

        } catch (err) {
            alert("Token expired or invalid");
        }
    };

    return (
        <div
            className="min-h-screen w-full bg-gradient-to-br from-teal-900 via-orange-200 to-orange-400 bg-fixed flex items-start justify-center py-24"
        >
            <div className="bg-gradient-to-br from-teal-900 via-orange-200 backdrop-blur-md rounded-2xl  border border-white/90  shadow-2xl p-8 w-[600px] ">
                <h1 className="text-3xl font-bold mb-4 text-center">
                    Reset Password</h1>
                <div className="flex items-center gap-2">
                    <input
                        type="password"
                        placeholder="Enter new password"
                        className="flex-1 border border-gray-800 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-900 text-black bg-transparent placeholder-gray-600"
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <button className="px-4 py-2 bg-teal-900 rounded text-white font-semibold rounded hover:opacity-90 transition"
                        onClick={handleReset}>
                        Reset Password
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ResetPassword;