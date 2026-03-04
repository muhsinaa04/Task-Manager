import { useState } from "react";
import api from "./api/axios";
import AuthNavbar from "../components/authNavbar";

function ForgotPassword() {

    const [email, setEmail] = useState("");

    const handleSubmit = async () => {
        try {
            await api.post("/profile/forgot-password", { email });
            alert("Reset link sent to email");
        } catch (err) {
            alert("User not found");
        }
    };

    return (
        <div
            className="min-h-screen w-full bg-gradient-to-br from-teal-900 via-orange-200 to-orange-400 bg-fixed flex items-start justify-center py-24"
        >
            <AuthNavbar/>
            <div className="bg-gradient-to-br from-teal-900 via-orange-200 backdrop-blur-md rounded-2xl  border border-white/90  shadow-2xl p-8 w-[600px] ">
                <h1 className="text-3xl font-bold mb-4 text-center">
                    Forgot Password</h1>
                <br/>
                <div className="flex items-center gap-2">
                    <input
                        type="email"
                        placeholder="Enter your email"
                        className="flex-1 border border-gray-800 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-900 text-black bg-transparent placeholder-gray-600"
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <button className="px-4 py-2 bg-teal-900 rounded text-white font-semibold rounded hover:opacity-90 transition"
                        onClick={handleSubmit}>
                        Send Reset Link
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ForgotPassword;